import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopProduct, ShopVendor } from '@/models/Shop'
import { CATEGORIES } from '@/lib/shop/config'

export const dynamic = 'force-dynamic'
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Live products for the store. Filters: q, category, festival, deity, vendor (slug), sort (popular|new|price_asc|price_desc), page.
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  await connectDB()
  const approved = await (ShopVendor as any).find({ status: 'approved' }).select('_id slug business_name').lean()
  const filter: any = { status: 'live', stock: { $gt: 0 }, vendor_id: { $in: approved.map((v: any) => v._id) } }
  const q = (sp.get('q') || '').trim().slice(0, 60)
  if (q) filter.$or = [{ title: { $regex: esc(q), $options: 'i' } }, { title_hi: { $regex: esc(q), $options: 'i' } }, { tags: { $regex: esc(q), $options: 'i' } }, { short: { $regex: esc(q), $options: 'i' } }]
  const cat = sp.get('category'); if (cat && (CATEGORIES as readonly string[]).includes(cat)) filter.category = cat
  const fest = sp.get('festival'); if (fest) filter.festivals = fest
  const deity = sp.get('deity'); if (deity) filter.deities = deity
  const vs = sp.get('vendor'); if (vs) { const v = approved.find((x: any) => x.slug === vs); filter.vendor_id = v ? v._id : null }
  const sort: any = ({ new: { createdAt: -1 }, price_asc: { price_paise: 1 }, price_desc: { price_paise: -1 } } as any)[sp.get('sort') || ''] || { sold: -1, createdAt: -1 }
  const limit = Math.min(48, Number(sp.get('limit')) || 24), page = Math.max(1, Number(sp.get('page')) || 1)
  const [items, total, cats] = await Promise.all([
    (ShopProduct as any).find(filter).sort(sort).skip((page - 1) * limit).limit(limit)
      .select('slug title title_hi category short images price_paise mrp_paise vendor_name festivals karma_eligible stock sold').lean(),
    (ShopProduct as any).countDocuments(filter),
    (ShopProduct as any).aggregate([{ $match: { status: 'live', stock: { $gt: 0 }, vendor_id: { $in: approved.map((v: any) => v._id) } } }, { $group: { _id: '$category', n: { $sum: 1 } } }]),
  ])
  return NextResponse.json({ items, total, page, categories: cats.map((c: any) => ({ name: c._id, n: c.n })) })
}
