import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopProduct } from '@/models/Shop'
import { sessionUser, myVendor } from '@/lib/shop/server'
import { CATEGORIES, slugify } from '@/lib/shop/config'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const str = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max)
const list = (v: unknown, n = 20, max = 80) => (Array.isArray(v) ? v : String(v ?? '').split(',')).map(x => str(x, max)).filter(Boolean).slice(0, n)

function validate(b: any, t: (s: string, v?: any) => string) {
  const e: Record<string, string> = {}
  const rupeesToPaise = (x: unknown) => Math.round(Number(x) * 100)
  const d = {
    title: str(b.title, 120), title_hi: str(b.title_hi, 120), category: (CATEGORIES as readonly string[]).includes(b.category) ? b.category : '',
    short: str(b.short, 160), description: str(b.description, 4000), description_hi: str(b.description_hi, 4000),
    contents: list(b.contents, 30, 120), images: list(b.images, 6, 500).filter(u => /^https:\/\//.test(u)),
    price_paise: rupeesToPaise(b.price), mrp_paise: b.mrp ? rupeesToPaise(b.mrp) : 0,
    stock: Math.max(0, Math.min(100000, Math.round(Number(b.stock) || 0))), weight_g: Math.max(0, Math.round(Number(b.weight_g) || 0)),
    festivals: list(b.festivals, 15), deities: list(b.deities, 10), tags: list(b.tags, 15, 40),
    karma_eligible: b.karma_eligible !== false,
  }
  if (d.title.length < 4) e.title = t('Enter a product name (at least 4 letters).')
  if (!d.category) e.category = t('Choose a category.')
  if (d.short.length < 10) e.short = t('Write a one-line summary (at least 10 letters).')
  if (d.description.length < 40) e.description = t('Describe the product in at least 40 characters: what it is, size, material, how it is used.')
  if (!Number.isFinite(d.price_paise) || d.price_paise < 100) e.price = t('Enter a price of at least ₹1.')
  if (d.mrp_paise && d.mrp_paise < d.price_paise) e.mrp = t('MRP cannot be lower than the selling price.')
  if (!d.images.length) e.images = t('Add at least one photo.')
  if (!d.weight_g) e.weight_g = t('Enter the packed weight in grams (needed for delivery).')
  return { d, e }
}

const CONTENT = ['title', 'title_hi', 'category', 'short', 'description', 'description_hi', 'contents', 'images']

async function vendorOr401() {
  const u = await sessionUser()
  if (!u) return { err: NextResponse.json({ error: getT()('Please sign in') }, { status: 401 }) }
  const v = await myVendor(u.email)
  if (!v || !['approved', 'pending'].includes(v.status)) return { err: NextResponse.json({ error: getT()('Your seller account is not active.') }, { status: 403 }) }
  return { v }
}

export async function GET() {
  const { v, err } = await vendorOr401(); if (err) return err
  const products = await (ShopProduct as any).find({ vendor_id: v._id }).sort({ updatedAt: -1 }).lean()
  return NextResponse.json({ products })
}

export async function POST(req: NextRequest) {
  const t = getT()
  const { v, err } = await vendorOr401(); if (err) return err
  const b = await req.json().catch(() => ({}))
  const { d, e } = validate(b, t)
  if (Object.keys(e).length) return NextResponse.json({ error: t('Please fix the highlighted fields.'), errors: e }, { status: 400 })
  await connectDB()
  let slug = slugify(d.title) || 'item'
  if (await (ShopProduct as any).exists({ slug })) slug = `${slug}-${Date.now().toString(36).slice(-5)}`
  const product = await (ShopProduct as any).create({ ...d, slug, vendor_id: v._id, vendor_name: v.business_name, status: b.draft ? 'draft' : 'pending' })
  return NextResponse.json({ product }, { status: 201 })
}

// Edit. Price, stock and tags change at once; changes to the name, text or photos of a live product go back for review.
export async function PATCH(req: NextRequest) {
  const t = getT()
  const { v, err } = await vendorOr401(); if (err) return err
  const b = await req.json().catch(() => ({}))
  const p = await (ShopProduct as any).findOne({ _id: String(b._id || ''), vendor_id: v._id }).lean().catch(() => null)
  if (!p) return NextResponse.json({ error: t('Not found') }, { status: 404 })
  if (b.action === 'pause' || b.action === 'resume') {
    const status = b.action === 'pause' ? 'paused' : (p.approved_at ? 'live' : 'pending')
    await (ShopProduct as any).updateOne({ _id: p._id }, { status })
    return NextResponse.json({ ok: true, status })
  }
  const { d, e } = validate(b, t)
  if (Object.keys(e).length) return NextResponse.json({ error: t('Please fix the highlighted fields.'), errors: e }, { status: 400 })
  const changed = CONTENT.some(k => JSON.stringify((d as any)[k]) !== JSON.stringify(p[k] ?? (Array.isArray((d as any)[k]) ? [] : '')))
  const status = b.draft ? 'draft' : p.status === 'live' && !changed ? 'live' : p.status === 'paused' ? 'paused' : 'pending'
  const product = await (ShopProduct as any).findOneAndUpdate({ _id: p._id }, { ...d, status, ...(changed ? { approved_at: null } : {}) }, { new: true }).lean()
  return NextResponse.json({ product, reReview: status === 'pending' && p.status === 'live' })
}

export async function DELETE(req: NextRequest) {
  const { v, err } = await vendorOr401(); if (err) return err
  const b = await req.json().catch(() => ({}))
  const p = await (ShopProduct as any).findOne({ _id: String(b._id || ''), vendor_id: v._id }).lean().catch(() => null)
  if (!p) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  // Products that have sold are kept (orders point to them) and only paused.
  if (p.sold > 0) await (ShopProduct as any).updateOne({ _id: p._id }, { status: 'paused' })
  else await (ShopProduct as any).deleteOne({ _id: p._id })
  return NextResponse.json({ ok: true })
}
