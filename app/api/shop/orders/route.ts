import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopOrder } from '@/models/Shop'
import { sessionUser, releaseStaleReservations } from '@/lib/shop/server'

export const dynamic = 'force-dynamic'

// Your Pooja Store orders, newest first (unpaid ones older than 2 hours are cancelled first).
export async function GET() {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: 'Please sign in' }, { status: 401 })
  await connectDB()
  await releaseStaleReservations(u.email)
  const orders = await (ShopOrder as any).find({ user_email: u.email, status: { $ne: 'placed' } }).sort({ createdAt: -1 }).limit(100)
    .select('number vendor_name items items_paise shipping_paise karma_points karma_paise total_paise status tracking history ship_to createdAt demo').lean()
  return NextResponse.json({ orders })
}
