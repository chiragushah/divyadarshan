import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopVendor, ShopProduct, ShopOrder } from '@/models/Shop'
import { isAdmin, refundPoints, razorpayRefund, razorpayKeys } from '@/lib/shop/server'
import { NEXT_STATUS, VENDOR_STATUSES, type OrderStatus } from '@/lib/shop/config'

export const dynamic = 'force-dynamic'
const str = (v: unknown, max = 300) => String(v ?? '').trim().slice(0, max)

// Everything the Marketplace tab of the admin portal shows.
export async function GET(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  await connectDB()
  const [vendors, products, orders] = await Promise.all([
    (ShopVendor as any).find().sort({ createdAt: -1 }).lean(),
    (ShopProduct as any).find().sort({ updatedAt: -1 }).limit(3000).lean(),
    (ShopOrder as any).find({ status: { $ne: 'placed' } }).sort({ createdAt: -1 }).limit(5000).lean(),
  ])
  return NextResponse.json({ vendors, products, orders, payments: razorpayKeys() ? 'razorpay' : 'demo' })
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  await connectDB()
  const b = await req.json().catch(() => ({}))
  const id = str(b.id, 40)

  if (b.kind === 'vendor') {
    const set: any = {}
    if (VENDOR_STATUSES.includes(b.status)) set.status = b.status
    if (b.commission_pct != null) { const c = Number(b.commission_pct); if (!(c >= 0 && c <= 40)) return NextResponse.json({ error: 'Commission must be 0–40%' }, { status: 400 }); set.commission_pct = c }
    if (b.review_note != null) set.review_note = str(b.review_note)
    if (set.status === 'rejected' && !set.review_note) return NextResponse.json({ error: 'Give the seller a reason' }, { status: 400 })
    const v = await (ShopVendor as any).findOneAndUpdate({ _id: id }, set, { new: true }).lean()
    // A suspended seller's products leave the store at once (the store also checks the seller's status).
    return NextResponse.json({ vendor: v })
  }

  if (b.kind === 'product') {
    if (!['live', 'rejected', 'paused'].includes(b.status)) return NextResponse.json({ error: 'Bad status' }, { status: 400 })
    if (b.status === 'rejected' && str(b.review_note).length < 5) return NextResponse.json({ error: 'Give the seller a reason' }, { status: 400 })
    const p = await (ShopProduct as any).findOneAndUpdate({ _id: id }, { status: b.status, review_note: str(b.review_note), ...(b.status === 'live' ? { approved_at: new Date() } : {}) }, { new: true }).lean()
    return NextResponse.json({ product: p })
  }

  if (b.kind === 'order') {
    const o = await (ShopOrder as any).findOne({ _id: id }).lean()
    if (!o) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    const to = String(b.status) as OrderStatus
    const allowed = [...(NEXT_STATUS[o.status as OrderStatus] || []), ...(o.status !== 'delivered' && o.status !== 'cancelled' ? ['cancelled'] : [])]
    if (!allowed.includes(to)) return NextResponse.json({ error: `Cannot move from ${o.status} to ${to}` }, { status: 400 })
    if (to === 'cancelled' && str(b.note).length < 5) return NextResponse.json({ error: 'Give a reason for cancelling' }, { status: 400 })
    await (ShopOrder as any).updateOne({ _id: o._id, status: o.status }, { status: to, $push: { history: { status: to, at: new Date(), by: 'admin', note: str(b.note, 200) } } })
    if (to === 'cancelled') {
      await refundPoints(o.user_email, `order:${o._id}`, o.karma_points || 0)
      if (!o.demo) await razorpayRefund(o, 'Cancelled by DivyaDarshanam')
    }
    return NextResponse.json({ ok: true })
  }
  return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
}
