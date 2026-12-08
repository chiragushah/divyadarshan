import { NextResponse } from 'next/server'
import crypto from 'crypto'
import connectDB from '@/lib/mongodb/connect'
import { ReferralCode, Referral } from '@/models/Referral'
import { KarmaEvent } from '@/models/Karma'
import { sessionUser } from '@/lib/shop/server'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
import { MONTHLY_REWARDED } from '@/lib/membership'

/** Make or fetch the signed-in person's invite code: 6 letters and digits, easy to read aloud (no 0/O, 1/I). */
async function codeFor(email: string, name: string) {
  const have = await ReferralCode.findOne({ email }).lean()
  if (have) return have.code
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const stem = (name || email).replace(/[^a-z]/gi, '').toUpperCase().slice(0, 3).padEnd(3, 'D')
  for (let i = 0; i < 6; i++) {
    const code = stem + Array.from(crypto.randomBytes(3), b => ALPHA[b % ALPHA.length]).join('')
    try { await ReferralCode.create({ email, code }); return code } catch (e: any) { if (e?.code !== 11000) throw e; const again = await ReferralCode.findOne({ email }).lean(); if (again) return again.code }
  }
  throw new Error('could not make a code')
}

// GET: my invite code and link, and how my invites are doing.
export async function GET() {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  await connectDB()
  const code = await codeFor(u.email, u.name)
  const refs = await Referral.find({ referrer_email: u.email }).sort({ createdAt: -1 }).limit(200).lean()
  const points = await KarmaEvent.aggregate([{ $match: { user_email: u.email, action: { $in: ['referral_join', 'referral_member'] } } }, { $group: { _id: null, p: { $sum: '$points' } } }])
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  return NextResponse.json({
    code, link: `https://divyadarshanam.org/?ref=${code}`,
    joined: refs.length, members: refs.filter((r: any) => r.member_reward).length, points: points[0]?.p || 0,
    rewardedThisMonth: refs.filter((r: any) => r.rewarded && new Date(r.createdAt) >= monthStart).length, monthlyLimit: MONTHLY_REWARDED,
    recent: refs.slice(0, 20).map((r: any) => ({ when: r.createdAt, who: r.referee_email.replace(/^(.).*(@.*)$/, '$1•••$2'), member: !!r.member_reward })),
  })
}
