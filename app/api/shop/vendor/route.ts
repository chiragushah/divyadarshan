import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopVendor } from '@/models/Shop'
import { sessionUser, myVendor } from '@/lib/shop/server'
import { CATEGORIES, PHONE_RE, PINCODE_RE, GSTIN_RE, slugify } from '@/lib/shop/config'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const str = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max)
const TYPES = ['shop', 'temple_store', 'manufacturer', 'artisan', 'trust']

/** Validates the seller application / profile. Returns field errors keyed by form field. */
function validate(b: any, t: (s: string, v?: any) => string) {
  const e: Record<string, string> = {}
  const d = {
    business_name: str(b.business_name, 100), owner_name: str(b.owner_name, 80),
    phone: str(b.phone, 15).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, ''), email: str(b.email, 120).toLowerCase(),
    business_type: TYPES.includes(b.business_type) ? b.business_type : '', gstin: str(b.gstin, 15).toUpperCase(),
    years_in_business: Math.max(0, Math.min(150, Math.round(Number(b.years_in_business) || 0))),
    address: { line1: str(b.address?.line1, 150), line2: str(b.address?.line2, 150), city: str(b.address?.city, 60), state: str(b.address?.state, 60), pincode: str(b.address?.pincode, 6) },
    ships_to: ['all_india', 'state', 'city'].includes(b.ships_to) ? b.ships_to : 'all_india',
    dispatch_days: Math.max(1, Math.min(10, Math.round(Number(b.dispatch_days) || 2))),
    categories: (Array.isArray(b.categories) ? b.categories : []).filter((c: string) => (CATEGORIES as readonly string[]).includes(c)),
    about: str(b.about, 1500), temple_link: str(b.temple_link, 100),
  }
  if (d.business_name.length < 3) e.business_name = t('Enter your shop or organisation name (at least 3 letters).')
  if (d.owner_name.length < 3) e.owner_name = t('Enter the name of the person responsible.')
  if (!PHONE_RE.test(d.phone)) e.phone = t('Enter a 10-digit Indian mobile number.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = t('Enter a valid email address.')
  if (!d.business_type) e.business_type = t('Choose what kind of seller you are.')
  if (d.gstin && !GSTIN_RE.test(d.gstin)) e.gstin = t('This GSTIN does not look right. It has 15 characters, e.g. 27ABCDE1234F1Z5.')
  if (d.address.line1.length < 5) e['address.line1'] = t('Enter the shop or pickup address.')
  if (d.address.city.length < 2) e['address.city'] = t('Enter the city or town.')
  if (!d.address.state) e['address.state'] = t('Choose the state.')
  if (!PINCODE_RE.test(d.address.pincode)) e['address.pincode'] = t('Enter a valid 6-digit PIN code.')
  if (!d.categories.length) e.categories = t('Choose at least one category you will sell.')
  if (d.about.length < 40) e.about = t('Tell buyers about your shop in at least 40 characters.')
  return { d, e }
}

export async function GET() {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  return NextResponse.json({ vendor: await myVendor(u.email) })
}

// Apply to sell
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  if (!b.agree_terms) return NextResponse.json({ error: t('Please accept the seller terms.'), errors: { agree_terms: t('Please accept the seller terms.') } }, { status: 400 })
  const { d, e } = validate(b, t)
  if (Object.keys(e).length) return NextResponse.json({ error: t('Please fix the highlighted fields.'), errors: e }, { status: 400 })
  await connectDB()
  if (await myVendor(u.email)) return NextResponse.json({ error: t('You have already applied.') }, { status: 409 })
  let slug = slugify(d.business_name) || 'seller'
  if (await (ShopVendor as any).exists({ slug })) slug = `${slug}-${Date.now().toString(36).slice(-4)}`
  const vendor = await (ShopVendor as any).create({ ...d, slug, user_email: u.email, status: 'pending', agreed_terms_at: new Date() })
  return NextResponse.json({ vendor }, { status: 201 })
}

// Update your seller profile. Changing the business name of an approved seller sends it back for review.
export async function PATCH(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const v = await myVendor(u.email)
  if (!v) return NextResponse.json({ error: t('Not found') }, { status: 404 })
  const { d, e } = validate(await req.json().catch(() => ({})), t)
  if (Object.keys(e).length) return NextResponse.json({ error: t('Please fix the highlighted fields.'), errors: e }, { status: 400 })
  const reReview = v.status === 'approved' && d.business_name !== v.business_name
  const vendor = await (ShopVendor as any).findOneAndUpdate({ _id: v._id }, { ...d, ...(reReview ? { status: 'pending', review_note: 'Name changed: waiting for review' } : {}), ...(v.status === 'rejected' ? { status: 'pending' } : {}) }, { new: true }).lean()
  return NextResponse.json({ vendor })
}
