import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopProduct, ShopVendor } from '@/models/Shop'

export const dynamic = 'force-dynamic'

export async function GET(_: NextRequest, { params }: { params: { slug: string } }) {
  await connectDB()
  const p = await (ShopProduct as any).findOne({ slug: params.slug, status: 'live' }).lean()
  if (!p) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const v = await (ShopVendor as any).findOne({ _id: p.vendor_id, status: 'approved' }).select('business_name slug address.city address.state dispatch_days about business_type').lean()
  if (!v) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ product: p, vendor: v })
}
