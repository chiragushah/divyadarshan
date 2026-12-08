import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopCheckout } from '@/models/Shop'
import { sessionUser, razorpayKeys, razorpaySignatureOk, markCheckoutPaid } from '@/lib/shop/server'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'

// Confirms a payment. With Razorpay the signature must check out; in test mode (no Razorpay keys) the order is accepted without payment.
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  await connectDB()
  const c = await (ShopCheckout as any).findOne({ _id: String(b.checkout_id || ''), user_email: u.email }).lean().catch(() => null)
  if (!c) return NextResponse.json({ error: t('Order not found') }, { status: 404 })
  if (c.status === 'paid') return NextResponse.json({ ok: true, already: true })
  if (c.status !== 'created') return NextResponse.json({ error: t('This order was cancelled. Please place it again.') }, { status: 409 })

  if (c.method === 'demo') {
    if (razorpayKeys()) return NextResponse.json({ error: t('Payment is required.') }, { status: 402 })
    const r = await markCheckoutPaid(String(c._id), null, 'demo')
    return NextResponse.json({ ok: true, demo: true, earned: r?.earned ?? 0 })
  }
  if (b.razorpay_order_id !== c.razorpay_order_id || !razorpaySignatureOk(c.razorpay_order_id, String(b.razorpay_payment_id || ''), String(b.razorpay_signature || ''))) {
    return NextResponse.json({ error: t('We could not confirm this payment. If money was taken, it will be returned by Razorpay automatically.') }, { status: 400 })
  }
  const r = await markCheckoutPaid(String(c._id), String(b.razorpay_payment_id), 'razorpay')
  return NextResponse.json({ ok: true, earned: r?.earned ?? 0 })
}
