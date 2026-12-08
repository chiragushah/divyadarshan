import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { MembershipOrder } from '@/models/Membership'
import { sessionUser, karmaBalance, razorpayKeys, razorpayCreateOrder, payMode } from '@/lib/shop/server'
import { getMembership, gatingOn, aiPlanAllowance } from '@/lib/membershipServer'
import { MEMBERSHIP_PRICE_PAISE, maxMembershipPoints, MEMBERSHIP_MIN_POINTS } from '@/lib/membership'
import { PHONE_RE, STATES } from '@/lib/shop/config'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const str = (v: unknown, n = 120) => String(v ?? '').trim().slice(0, n)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// GET: my membership, whether it can be bought now, my points and this month's AI plan use.
export async function GET(req: NextRequest) {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ signedIn: false, active: false, gating: gatingOn(), mode: 'off', balance: 0, ai: { used: 0, limit: 0 } })
  const [m, balance, ai, mode] = await Promise.all([getMembership(u.email), karmaBalance(u.email).catch(() => 0), aiPlanAllowance(u.email), payMode(req)])
  return NextResponse.json({ signedIn: true, active: !!m?.active, expires_at: m?.expires_at, since: m?.since, gating: gatingOn(), mode, balance, ai: { used: ai.used, limit: ai.limit } })
}

// POST: start a checkout for one year, for yourself or as a gift. Price and points are worked out here.
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const mode = await payMode(req)
  if (mode === 'off') return NextResponse.json({ error: t('Membership is not on sale yet. Please check back soon.') }, { status: 503 })
  const b = await req.json().catch(() => ({}))
  const errors: Record<string, string> = {}
  const name = str(b.name, 80), phone = str(b.phone, 10), city = str(b.city, 60), state = str(b.state, 60)
  if (name.length < 2) errors.name = t('Enter your full name.')
  if (!PHONE_RE.test(phone)) errors.phone = t('Enter a 10-digit Indian mobile number.')
  if (city.length < 2) errors.city = t('Enter your city or town.')
  if (!STATES.includes(state)) errors.state = t('Choose your state.')
  const gift = !!b.gift
  const memberEmail = gift ? str(b.gift_email, 120).toLowerCase() : u.email
  if (gift && !EMAIL_RE.test(memberEmail)) errors.gift_email = t('Enter the email address of the person you are gifting to.')
  if (gift && memberEmail === u.email) errors.gift_email = t('This is your own email. Untick “gift” to buy for yourself.')
  const message = str(b.gift_message, 200)
  if (Object.keys(errors).length) return NextResponse.json({ error: t('Please check the highlighted fields.'), errors }, { status: 400 })

  await connectDB()
  const balance = await karmaBalance(u.email)
  let points = Math.max(0, Math.round(Number(b.use_points) || 0))
  if (points && points < MEMBERSHIP_MIN_POINTS) return NextResponse.json({ error: t('Use at least {n} points, or none.', { n: MEMBERSHIP_MIN_POINTS }) }, { status: 400 })
  points = Math.min(points, maxMembershipPoints(balance))
  const karmaPaise = points * 10
  const total = MEMBERSHIP_PRICE_PAISE - karmaPaise
  const order = await MembershipOrder.create({ buyer_email: u.email, member_email: memberEmail, gift, gift_message: message, name, phone, city, state,
    price_paise: MEMBERSHIP_PRICE_PAISE, karma_points: points, karma_paise: karmaPaise, total_paise: total, method: mode })
  if (mode === 'demo') return NextResponse.json({ order_id: String(order._id), mode, total_paise: total })
  try {
    const rp = await razorpayCreateOrder(total, `DDM-${order._id}`, { membership_order: String(order._id), member: memberEmail })
    await MembershipOrder.updateOne({ _id: order._id }, { $set: { razorpay_order_id: rp.id } })
    return NextResponse.json({ order_id: String(order._id), mode, total_paise: total, razorpay: { key: razorpayKeys()!.id, order_id: rp.id, amount: rp.amount, email: u.email, name, phone } })
  } catch {
    await MembershipOrder.updateOne({ _id: order._id }, { $set: { status: 'failed' } })
    return NextResponse.json({ error: t('We could not start the payment. Please try again in a minute.') }, { status: 502 })
  }
}
