import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { MembershipOrder } from '@/models/Membership'
import { Referral } from '@/models/Referral'
import { sessionUser, razorpaySignatureOk, karmaBalance } from '@/lib/shop/server'
import { grantMembership, grantKarma, isMember } from '@/lib/membershipServer'
import { sendMail } from '@/lib/mailer'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const esc = (s: string) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

// Confirms a membership payment (Razorpay signature, or a test-mode order) and starts or extends the membership.
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  await connectDB()
  const order = await MembershipOrder.findOne({ _id: b.order_id, buyer_email: u.email })
  if (!order) return NextResponse.json({ error: t('Order not found') }, { status: 404 })
  if (order.status === 'paid') return NextResponse.json({ ok: true, member_email: order.member_email, demo: order.method === 'demo' })
  if (order.status !== 'created') return NextResponse.json({ error: t('This order was cancelled. Please place it again.') }, { status: 400 })
  if (order.method === 'razorpay') {
    if (!razorpaySignatureOk(order.razorpay_order_id, String(b.razorpay_payment_id || ''), String(b.razorpay_signature || '')))
      return NextResponse.json({ error: t('We could not confirm this payment. If money was taken, it will be returned by Razorpay automatically.') }, { status: 400 })
    order.razorpay_payment_id = String(b.razorpay_payment_id)
  }
  // Points: take what was agreed, or what is left if the balance changed meanwhile.
  if (order.karma_points) {
    const bal = await karmaBalance(u.email)
    const use = Math.min(order.karma_points, bal)
    if (use > 0) await grantKarma(u.email, 'membership_redeem', `mo-${order._id}`, -use, 'Used points for membership')
  }
  order.status = 'paid'; order.paid_at = new Date()
  await order.save()
  await grantMembership(order.member_email, { source: order.gift ? 'gift' : 'purchase', orderId: String(order._id), paidPaise: order.method === 'demo' ? 0 : order.total_paise,
    note: order.gift ? `Gift from ${u.email}` : '', details: order.gift ? {} : { name: order.name, phone: order.phone, city: order.city, state: order.state } })

  // The friend who invited the new member gets a reward: a month of membership if they are a member, else points.
  const ref = await Referral.findOne({ referee_email: order.member_email, member_reward: false })
  if (ref) {
    if (await isMember(ref.referrer_email)) await grantMembership(ref.referrer_email, { days: 30, source: 'referral', note: `Friend ${order.member_email} became a member` })
    else await grantKarma(ref.referrer_email, 'referral_member', order.member_email)
    ref.member_reward = true; await ref.save()
  }
  if (order.gift) {
    const from = u.name || u.email
    sendMail({ to: order.member_email, subject: `${from} gave you a year of DivyaDarshanam membership`,
      text: `${from} gave you a year of DivyaDarshanam membership.${order.gift_message ? `\n\n"${order.gift_message}"` : ''}\n\nSign in or create a free account with this email address to use it: https://divyadarshanam.org/membership`,
      html: `<p><strong>${esc(from)}</strong> gave you a year of DivyaDarshanam membership.</p>${order.gift_message ? `<p><em>“${esc(order.gift_message)}”</em></p>` : ''}<p>Sign in or create a free account with this email address to use it: <a href="https://divyadarshanam.org/membership">divyadarshanam.org/membership</a></p>` }).catch(() => {})
  }
  return NextResponse.json({ ok: true, member_email: order.member_email, gift: order.gift, demo: order.method === 'demo' })
}
