import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { PartnerClick, PartnerDeal } from '@/models/Partner'
import { isAdmin } from '@/lib/shop/server'
import { partnerById, DEAL_STAGES, withTracking } from '@/lib/partners'

export const dynamic = 'force-dynamic'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Clicks (grouped by day, partner and page, last 365 days) and every partnership.
export async function GET(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  await connectDB()
  const since = new Date(Date.now() - 365 * 864e5)
  const [clicks, deals] = await Promise.all([
    PartnerClick.aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: { day: '$day', partner: '$partner', cat: '$cat', src: '$src', tracked: '$tracked' }, n: { $sum: 1 } } }]),
    PartnerDeal.find().lean(),
  ])
  return NextResponse.json({ clicks: clicks.map((c: any) => ({ ...c._id, n: c.n })), deals })
}

// PATCH {partner, stage, note?}: move a partnership on the pipeline board. Going live needs tracking set up.
export async function PATCH(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  if (!partnerById(b.partner) || !DEAL_STAGES.includes(b.stage)) return NextResponse.json({ error: 'Unknown partner or stage' }, { status: 400 })
  await connectDB()
  const d = await PartnerDeal.findOne({ partner: b.partner })
  if (!d) return NextResponse.json({ error: 'Add the partnership details first' }, { status: 404 })
  if (b.stage === 'live' && withTracking('https://example.com/x', d) === 'https://example.com/x')
    return NextResponse.json({ error: 'Add the tracking link or parameter before marking it live' }, { status: 400 })
  if (b.stage === 'paused' && !(String(b.note || '').trim().length >= 3)) return NextResponse.json({ error: 'Say why it is paused' }, { status: 400 })
  d.stage = b.stage
  d.history.push({ at: new Date(), by: 'admin', stage: b.stage, note: String(b.note || '').slice(0, 300) })
  await d.save()
  return NextResponse.json({ ok: true })
}

// POST {partner, ...details} creates or updates a partnership; POST {partner, earning:{month, amount, orders}} records earnings.
export async function POST(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  if (!partnerById(b.partner)) return NextResponse.json({ error: 'Choose a partner' }, { status: 400 })
  await connectDB()
  if (b.earning) {
    const { month, amount, orders } = b.earning
    const errors: Record<string, string> = {}
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month || '')) errors.month = 'Choose the month'
    if (!(Number(amount) >= 0 && Number(amount) <= 1e8)) errors.amount = 'Enter the amount in rupees'
    if (orders != null && orders !== '' && !(Number.isInteger(Number(orders)) && Number(orders) >= 0)) errors.orders = 'Whole number'
    if (Object.keys(errors).length) return NextResponse.json({ error: 'Please check the highlighted fields.', errors }, { status: 400 })
    const d = await PartnerDeal.findOne({ partner: b.partner })
    if (!d) return NextResponse.json({ error: 'Add the partnership details first' }, { status: 404 })
    d.earnings = d.earnings.filter((e: any) => e.month !== month)
    d.earnings.push({ month, amount_paise: Math.round(Number(amount) * 100), orders: orders === '' || orders == null ? undefined : Number(orders) })
    await d.save()
    return NextResponse.json({ ok: true })
  }
  const errors: Record<string, string> = {}
  const str = (k: string, max = 300) => String(b[k] ?? '').trim().slice(0, max)
  const network = str('network', 60)
  if (network.length < 2) errors.network = 'Name the network, or “Direct”'
  const ctype = b.commission_type === 'per_order' ? 'per_order' : 'percent'
  const commission = b.commission === '' || b.commission == null ? undefined : Number(b.commission)
  if (commission != null && !(commission >= 0 && commission <= (ctype === 'percent' ? 100 : 100000))) errors.commission = ctype === 'percent' ? '0 to 100' : 'Rupees per order'
  const cookie = b.cookie_days === '' || b.cookie_days == null ? undefined : Number(b.cookie_days)
  if (cookie != null && !(Number.isInteger(cookie) && cookie >= 0 && cookie <= 365)) errors.cookie_days = '0 to 365 days'
  const link_template = str('link_template', 500), url_param = str('url_param', 120)
  if (link_template && !/^https:\/\/\S+$/.test(link_template)) errors.link_template = 'Must start with https://'
  else if (link_template && !link_template.includes('{url}')) errors.link_template = 'Put {url} where the partner address goes'
  if (url_param && !/^[\w.-]+=[\w.%-]+$/.test(url_param)) errors.url_param = 'Like tag=yourid-21'
  const contact_email = str('contact_email', 120)
  if (contact_email && !EMAIL_RE.test(contact_email)) errors.contact_email = 'Enter a valid email'
  const contact_phone = str('contact_phone', 20)
  if (contact_phone && !/^\+?[\d\s-]{8,16}$/.test(contact_phone)) errors.contact_phone = 'Enter a valid phone number'
  if (Object.keys(errors).length) return NextResponse.json({ error: 'Please check the highlighted fields.', errors }, { status: 400 })
  const set = { network, commission_type: ctype, commission, cookie_days: cookie, link_template, url_param, contact_name: str('contact_name', 80), contact_email, contact_phone, notes: str('notes', 1000) }
  const d = await PartnerDeal.findOneAndUpdate({ partner: b.partner }, { $set: set, $setOnInsert: { stage: 'prospect', history: [{ at: new Date(), by: 'admin', stage: 'prospect', note: 'Added' }] } }, { upsert: true, new: true })
  return NextResponse.json({ deal: d })
}
