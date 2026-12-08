import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopCheckout } from '@/models/Shop'
import { sessionUser, cancelCheckout } from '@/lib/shop/server'

export const dynamic = 'force-dynamic'

// The buyer closed the payment window: cancel the unpaid orders and give the points back.
export async function POST(req: NextRequest) {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: 'Please sign in' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  await connectDB()
  const c = await (ShopCheckout as any).findOne({ _id: String(b.checkout_id || ''), user_email: u.email, status: 'created' }).lean().catch(() => null)
  if (c) await cancelCheckout(c, 'Payment window closed')
  return NextResponse.json({ ok: true })
}
