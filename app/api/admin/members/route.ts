import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { Membership, MembershipOrder } from '@/models/Membership'
import { Referral } from '@/models/Referral'
import { ChallengeEntry } from '@/models/ChallengeEntry'
import { isAdmin, razorpayKeys } from '@/lib/shop/server'
import { grantMembership, gatingOn } from '@/lib/membershipServer'
import { FOLLOW_UP_STAGES } from '@/lib/membership'

export const dynamic = 'force-dynamic'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Everything the Members tab of the admin portal shows.
export async function GET(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  await connectDB()
  const [members, orders, referrals, challenges] = await Promise.all([
    Membership.find().sort({ expires_at: 1 }).limit(20000).lean(),
    MembershipOrder.find({ status: 'paid' }).sort({ paid_at: -1 }).limit(20000).select('buyer_email member_email gift total_paise karma_points state city method paid_at').lean(),
    Referral.find().sort({ createdAt: -1 }).limit(20000).select('referrer_email referee_email rewarded member_reward createdAt').lean(),
    ChallengeEntry.aggregate([{ $group: { _id: '$challenge', joined: { $sum: 1 }, completed: { $sum: { $cond: [{ $ifNull: ['$completed_at', false] }, 1, 0] } } } }]),
  ])
  return NextResponse.json({ members, orders, referrals, challenges, payments: razorpayKeys() ? 'razorpay' : 'demo', gating: gatingOn() })
}

// PATCH {id, follow_up, follow_note}: move a member on the renewals board.
export async function PATCH(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  if (!FOLLOW_UP_STAGES.includes(b.follow_up)) return NextResponse.json({ error: 'Unknown stage' }, { status: 400 })
  if (b.follow_up === 'lapsed' && !String(b.follow_note || '').trim()) return NextResponse.json({ error: 'Add a note on why the member did not renew' }, { status: 400 })
  await connectDB()
  const m = await Membership.findOneAndUpdate({ _id: b.id }, { $set: { follow_up: b.follow_up, ...(b.follow_note != null ? { follow_note: String(b.follow_note).slice(0, 500) } : {}) } }, { new: true }).lean()
  return NextResponse.json({ member: m })
}

// POST {email, days, reason}: grant membership by hand (a temple partner, a volunteer, a complaint resolved).
export async function POST(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const errors: Record<string, string> = {}
  const email = String(b.email || '').trim().toLowerCase()
  const days = Math.round(Number(b.days))
  const reason = String(b.reason || '').trim()
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address'
  if (!(days >= 7 && days <= 730)) errors.days = 'Choose between 7 and 730 days'
  if (reason.length < 5) errors.reason = 'Say why (at least 5 characters)'
  if (Object.keys(errors).length) return NextResponse.json({ error: 'Please check the form', errors }, { status: 400 })
  await connectDB()
  const m = await grantMembership(email, { days, source: 'admin', note: reason })
  return NextResponse.json({ member: m })
}
