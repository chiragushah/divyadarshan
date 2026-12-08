// Pooja Store server helpers: sellers, karma balance and redemption, Razorpay.
import crypto from 'crypto'
import { NextRequest } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { KarmaEvent } from '@/models/Karma'
import { ShopVendor, ShopCheckout, ShopOrder } from '@/models/Shop'
import { AdminSession } from '@/models'
import { istDay } from '@/lib/karma'
import { EARN_PER_RUPEES, EARN_CAP_PER_ORDER } from './config'

export async function sessionUser() {
  const s = await getServerSession(authOptions)
  const email = s?.user?.email?.toLowerCase()
  return email ? { email, name: s?.user?.name || '' } : null
}

export async function isAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value
  if (!token) return false
  await connectDB()
  return !!(await (AdminSession as any).findOne({ token, expires_at: { $gt: new Date() } }))
}

/** The signed-in person's seller record, if they have one. */
export async function myVendor(email: string) {
  await connectDB()
  return (ShopVendor as any).findOne({ user_email: email }).lean()
}

// ── Karma ─────────────────────────────────────────────────────────────────
/** Spendable points = everything earned minus what was used (refunds add back). */
export async function karmaBalance(email: string): Promise<number> {
  await connectDB()
  await releaseStaleReservations(email)
  const agg = await (KarmaEvent as any).aggregate([{ $match: { user_email: email } }, { $group: { _id: null, p: { $sum: '$points' } } }])
  return Math.max(0, agg[0]?.p ?? 0)
}

/** Take points for a checkout (negative event). Unique per checkout, so it can never be taken twice. */
export async function redeemPoints(email: string, checkoutId: string, points: number) {
  if (points <= 0) return
  await (KarmaEvent as any).create({ user_email: email, action: 'shop_redeem', ref: checkoutId, points: -points, label: 'Used points in the Pooja Store', day: istDay() })
}

/** Give points back for a checkout that was not paid, or an order that was cancelled. */
export async function refundPoints(email: string, ref: string, points: number) {
  if (points <= 0) return
  try {
    await (KarmaEvent as any).create({ user_email: email, action: 'shop_refund', ref, points, label: 'Points returned from an order', day: istDay() })
  } catch (e: any) { if (e?.code !== 11000) throw e }
}

/** Points for a paid order: 1 per ₹10 actually paid, capped. Not part of the daily cap. */
export async function awardPurchase(email: string, checkoutId: string, paidPaise: number) {
  const points = Math.min(EARN_CAP_PER_ORDER, Math.floor(paidPaise / 100 / EARN_PER_RUPEES))
  if (points <= 0) return 0
  try {
    await (KarmaEvent as any).create({ user_email: email, action: 'shop_purchase', ref: checkoutId, points, label: 'Bought from the Pooja Store', day: istDay() })
    return points
  } catch (e: any) { if (e?.code === 11000) return 0; throw e }
}

/** Checkouts left unpaid for 2 hours: cancel them and return their points. */
export async function releaseStaleReservations(email?: string) {
  const cutoff = new Date(Date.now() - 2 * 3600e3)
  const stale = await (ShopCheckout as any).find({ status: 'created', createdAt: { $lt: cutoff }, ...(email ? { user_email: email } : {}) }).limit(50).lean()
  for (const c of stale) await cancelCheckout(c, 'Payment not completed')
}

export async function cancelCheckout(c: any, note: string) {
  const r = await (ShopCheckout as any).updateOne({ _id: c._id, status: 'created' }, { status: 'cancelled' })
  if (!r.modifiedCount) return
  await (ShopOrder as any).updateMany({ checkout_id: c._id, status: 'placed' }, { status: 'cancelled', $push: { history: { status: 'cancelled', at: new Date(), by: 'system', note } } })
  await refundPoints(c.user_email, String(c._id), c.karma_points || 0)
}

// ── Razorpay ─────────────────────────────────────────────────────────────
export const razorpayKeys = () => {
  const id = process.env.RAZORPAY_KEY_ID, secret = process.env.RAZORPAY_KEY_SECRET
  return id && secret ? { id, secret } : null
}

export async function razorpayCreateOrder(amountPaise: number, receipt: string, notes: Record<string, string>) {
  const k = razorpayKeys()
  if (!k) throw new Error('Razorpay is not configured')
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${k.id}:${k.secret}`).toString('base64') },
    body: JSON.stringify({ amount: amountPaise, currency: 'INR', receipt: receipt.slice(0, 40), notes }),
  })
  const j = await res.json()
  if (!res.ok || !j.id) throw new Error(j?.error?.description || 'Could not start the payment')
  return j as { id: string; amount: number; currency: string }
}

/** Razorpay's checkout signature: HMAC-SHA256(order_id|payment_id, key secret). */
export function razorpaySignatureOk(orderId: string, paymentId: string, signature: string) {
  const k = razorpayKeys()
  if (!k || !orderId || !paymentId || !signature) return false
  const expected = crypto.createHmac('sha256', k.secret).update(`${orderId}|${paymentId}`).digest('hex')
  return expected.length === signature.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
}

export function orderNumber() {
  const d = new Date(Date.now() + 330 * 60e3)
  return `DD-${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, '0')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`
}

/** Mark a checkout paid: orders move to 'paid', stock goes down, the buyer earns points. Safe to call twice. */
export async function markCheckoutPaid(checkoutId: string, paymentId: string | null, method: 'razorpay' | 'demo') {
  const { ShopProduct } = await import('@/models/Shop')
  const c = await (ShopCheckout as any).findOneAndUpdate({ _id: checkoutId, status: 'created' }, { status: 'paid', razorpay_payment_id: paymentId || undefined }, { new: true }).lean()
  if (!c) return null
  const orders = await (ShopOrder as any).find({ checkout_id: c._id }).lean()
  for (const o of orders) {
    await (ShopOrder as any).updateOne({ _id: o._id }, { status: 'paid', demo: method === 'demo', $push: { history: { status: 'paid', at: new Date(), by: 'buyer', note: method === 'demo' ? 'Test mode: no money was charged' : 'Paid online' } } })
    for (const it of o.items) await (ShopProduct as any).updateOne({ _id: it.product_id }, { $inc: { stock: -it.qty, sold: it.qty } })
  }
  const earned = await awardPurchase(c.user_email, String(c._id), c.total_paise - c.shipping_paise)
  return { checkout: c, earned }
}

/** Refund one seller's parcel on Razorpay (part of the checkout's payment). Never throws: a failed refund is logged for manual follow-up. */
export async function razorpayRefund(order: any, reason: string) {
  const k = razorpayKeys()
  if (!k) return false
  try {
    const c = await (ShopCheckout as any).findOne({ _id: order.checkout_id }).lean()
    if (!c?.razorpay_payment_id || !order.total_paise) return false
    const res = await fetch(`https://api.razorpay.com/v1/payments/${c.razorpay_payment_id}/refund`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${k.id}:${k.secret}`).toString('base64') },
      body: JSON.stringify({ amount: order.total_paise, notes: { order: order.number, reason } }),
    })
    if (!res.ok) console.error('razorpay refund failed', order.number, await res.text())
    return res.ok
  } catch (e) { console.error('razorpay refund failed', order.number, e); return false }
}

// How checkout takes payment. Without Razorpay keys, test orders (no money taken) are allowed only off production,
// for signed-in admins, or when SHOP_TEST_ORDERS=on is set. Otherwise the store shows that payments are not switched on yet.
export async function payMode(req: NextRequest): Promise<'razorpay' | 'demo' | 'off'> {
  if (razorpayKeys()) return 'razorpay'
  if (process.env.VERCEL_ENV !== 'production' || process.env.SHOP_TEST_ORDERS === 'on') return 'demo'
  return (await isAdmin(req).catch(() => false)) ? 'demo' : 'off'
}
