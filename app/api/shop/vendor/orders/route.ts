import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopOrder } from '@/models/Shop'
import { sessionUser, myVendor, refundPoints, razorpayRefund } from '@/lib/shop/server'
import { NEXT_STATUS, type OrderStatus } from '@/lib/shop/config'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const str = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max)

export async function GET() {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  const v = await myVendor(u.email)
  if (!v) return NextResponse.json({ error: getT()('Not found') }, { status: 404 })
  const orders = await (ShopOrder as any).find({ vendor_id: v._id, status: { $ne: 'placed' } }).sort({ createdAt: -1 }).limit(2000).lean()
  return NextResponse.json({ orders })
}

// Move an order along the board. Shipping needs a courier and tracking number; cancelling returns the buyer's money and points.
export async function PATCH(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const v = await myVendor(u.email)
  if (!v) return NextResponse.json({ error: t('Not found') }, { status: 404 })
  const b = await req.json().catch(() => ({}))
  await connectDB()
  const o = await (ShopOrder as any).findOne({ _id: String(b.id || ''), vendor_id: v._id }).lean().catch(() => null)
  if (!o) return NextResponse.json({ error: t('Order not found') }, { status: 404 })
  const to = String(b.status) as OrderStatus
  if (!NEXT_STATUS[o.status as OrderStatus]?.includes(to)) return NextResponse.json({ error: t('An order cannot move from "{a}" to "{b}".', { a: o.status, b: to }) }, { status: 400 })
  const update: any = { status: to, $push: { history: { status: to, at: new Date(), by: 'seller', note: str(b.note, 200) } } }
  if (to === 'shipped') {
    const tracking = { courier: str(b.tracking?.courier, 60), awb: str(b.tracking?.awb, 40), url: str(b.tracking?.url, 300) }
    if (tracking.courier.length < 2 || tracking.awb.length < 4) return NextResponse.json({ error: t('Enter the courier name and tracking number to mark it shipped.'), errors: { courier: tracking.courier.length < 2 ? t('Required') : '', awb: tracking.awb.length < 4 ? t('Required') : '' } }, { status: 400 })
    update.tracking = tracking
  }
  if (to === 'cancelled' && str(b.note).length < 5) return NextResponse.json({ error: t('Tell the buyer why the order is cancelled.'), errors: { note: t('Required') } }, { status: 400 })
  await (ShopOrder as any).updateOne({ _id: o._id, status: o.status }, update)
  if (to === 'cancelled') {
    await refundPoints(o.user_email, `order:${o._id}`, o.karma_points || 0)
    if (!o.demo) await razorpayRefund(o, t('Cancelled by seller'))
  }
  return NextResponse.json({ ok: true })
}
