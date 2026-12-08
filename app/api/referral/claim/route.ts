import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ReferralCode, Referral } from '@/models/Referral'
import { User } from '@/models'
import { sessionUser } from '@/lib/shop/server'
import { grantKarma } from '@/lib/membershipServer'
import { MONTHLY_REWARDED } from '@/lib/membership'

export const dynamic = 'force-dynamic'
const NEW_ACCOUNT_DAYS = 14   // only new accounts can be counted as invited

// POST: called once after sign-in when the browser carries an invite code (cookie dd_ref, set by ?ref=CODE).
// Credits the invite if the account is new and was not invited before. Always clears the cookie.
export async function POST(req: NextRequest) {
  const done = (body: any) => { const r = NextResponse.json(body); r.cookies.set('dd_ref', '', { path: '/', maxAge: 0 }); return r }
  const u = await sessionUser()
  if (!u) return NextResponse.json({ ok: false }, { status: 401 })
  const code = String(req.cookies.get('dd_ref')?.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12)
  if (!code) return done({ ok: false })
  await connectDB()
  const owner = await ReferralCode.findOne({ code }).lean()
  if (!owner || owner.email === u.email) return done({ ok: false })
  const me: any = await (User as any).findOne({ email: u.email }).select('_id createdAt').lean()
  const created = me?.createdAt ? new Date(me.createdAt) : me?._id?.getTimestamp?.()
  if (!created || Date.now() - +created > NEW_ACCOUNT_DAYS * 864e5) return done({ ok: false, reason: 'not-new' })
  try {
    await Referral.create({ code, referrer_email: owner.email, referee_email: u.email })
  } catch { return done({ ok: false, reason: 'already' }) }
  const welcome = await grantKarma(u.email, 'referral_welcome', code)
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  const rewarded = await Referral.countDocuments({ referrer_email: owner.email, rewarded: true, createdAt: { $gte: monthStart } })
  if (rewarded < MONTHLY_REWARDED && (await grantKarma(owner.email, 'referral_join', u.email))) await Referral.updateOne({ referee_email: u.email }, { $set: { rewarded: true } })
  return done({ ok: true, welcome })
}
