import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { ShopProduct, ShopVendor, ShopCheckout, ShopOrder } from '@/models/Shop'
import { sessionUser, karmaBalance, redeemPoints, refundPoints, razorpayKeys, razorpayCreateOrder, orderNumber, payMode } from '@/lib/shop/server'
import { maxRedeemablePoints, pointsValuePaise, SHIPPING_PAISE, FREE_SHIPPING_FROM_PAISE, PHONE_RE, PINCODE_RE, MIN_REDEEM_POINTS } from '@/lib/shop/config'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const str = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max)

// GET: what the checkout page needs (karma balance, payment mode).
export async function GET(req: NextRequest) {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  return NextResponse.json({ balance: await karmaBalance(u.email), mode: await payMode(req) })
}

// POST: place the order. Prices, stock, shipping and points are all worked out here, never trusted from the browser.
export async function POST(req: NextRequest) {
  const t = getT()
  if ((await payMode(req)) === 'off') return NextResponse.json({ error: t('Online payment is not switched on yet. Please check back soon.') }, { status: 503 })
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const b = await req.json().catch(() => ({}))

  // Delivery details
  const ship = {
    name: str(b.ship_to?.name, 80), phone: str(b.ship_to?.phone, 15).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, ''),
    line1: str(b.ship_to?.line1, 150), line2: str(b.ship_to?.line2, 150), landmark: str(b.ship_to?.landmark, 100),
    city: str(b.ship_to?.city, 60), state: str(b.ship_to?.state, 60), pincode: str(b.ship_to?.pincode, 6),
  }
  const errors: Record<string, string> = {}
  if (ship.name.length < 2) errors.name = t('Enter the full name of the person receiving the parcel.')
  if (!PHONE_RE.test(ship.phone)) errors.phone = t('Enter a 10-digit Indian mobile number.')
  if (ship.line1.length < 5) errors.line1 = t('Enter the house number and street.')
  if (ship.city.length < 2) errors.city = t('Enter the city or town.')
  if (!ship.state) errors.state = t('Choose the state.')
  if (!PINCODE_RE.test(ship.pincode)) errors.pincode = t('Enter a valid 6-digit PIN code.')
  if (Object.keys(errors).length) return NextResponse.json({ error: t('Please check the delivery details.'), errors }, { status: 400 })

  // Cart
  const lines: { slug: string; qty: number }[] = (Array.isArray(b.items) ? b.items : []).slice(0, 30)
    .map((i: any) => ({ slug: str(i.slug, 80), qty: Math.min(20, Math.max(1, Math.round(Number(i.qty) || 1))) }))
  if (!lines.length) return NextResponse.json({ error: t('Your basket is empty.') }, { status: 400 })
  await connectDB()
  const products = await (ShopProduct as any).find({ slug: { $in: lines.map(l => l.slug) }, status: 'live' }).lean()
  const vendors = await (ShopVendor as any).find({ _id: { $in: products.map((p: any) => p.vendor_id) }, status: 'approved' }).lean()
  const vById = new Map<string, any>(vendors.map((v: any) => [String(v._id), v]))
  const problems: string[] = []
  const byVendor = new Map<string, { vendor: any; items: any[]; items_paise: number }>()
  for (const l of lines) {
    const p = products.find((x: any) => x.slug === l.slug)
    const v = p && vById.get(String(p.vendor_id))
    if (!p || !v) { problems.push(t('An item in your basket is no longer available.')); continue }
    if (p.stock < l.qty) { problems.push(t('Only {n} left of {title}.', { n: p.stock, title: p.title })); continue }
    const g = byVendor.get(String(v._id)) ?? { vendor: v, items: [], items_paise: 0 }
    g.items.push({ product_id: p._id, slug: p.slug, title: p.title, image: p.images?.[0] || '', category: p.category, price_paise: p.price_paise, qty: l.qty, karma_eligible: p.karma_eligible !== false })
    g.items_paise += p.price_paise * l.qty
    byVendor.set(String(v._id), g)
  }
  if (problems.length) return NextResponse.json({ error: problems.join(' '), problems }, { status: 409 })

  const groups = Array.from(byVendor.values())
  const itemsPaise = groups.reduce((s, g) => s + g.items_paise, 0)
  const eligiblePaise = groups.reduce((s, g) => s + g.items.filter(i => i.karma_eligible).reduce((a, i) => a + i.price_paise * i.qty, 0), 0)
  const shippingOf = (g: { items_paise: number }) => (g.items_paise >= FREE_SHIPPING_FROM_PAISE ? 0 : SHIPPING_PAISE)
  const shippingPaise = groups.reduce((s, g) => s + shippingOf(g), 0)

  // Karma points: at most 20% of eligible items, never more than the balance
  const balance = await karmaBalance(u.email)
  let points = Math.max(0, Math.round(Number(b.use_points) || 0))
  if (points && points < MIN_REDEEM_POINTS) return NextResponse.json({ error: t('Use at least {n} points, or none.', { n: MIN_REDEEM_POINTS }) }, { status: 400 })
  points = Math.min(points, maxRedeemablePoints(eligiblePaise, balance))
  const karmaPaise = pointsValuePaise(points)
  const total = itemsPaise + shippingPaise - karmaPaise
  if (total < 100) return NextResponse.json({ error: t('The amount to pay must be at least ₹1.') }, { status: 400 })

  const mode = razorpayKeys() ? 'razorpay' : 'demo' // 'off' was refused above
  const checkout = await (ShopCheckout as any).create({ user_email: u.email, items_paise: itemsPaise, shipping_paise: shippingPaise, karma_points: points, karma_paise: karmaPaise, total_paise: total, method: mode })
  if (points) await redeemPoints(u.email, String(checkout._id), points)

  // One order per seller. The karma discount is shared across them by item value; DivyaDarshanam pays it, not the seller.
  let pointsLeft = points
  const orderIds = []
  for (const [i, g] of groups.entries()) {
    const share = i === groups.length - 1 ? pointsLeft : Math.round(points * (g.items_paise / itemsPaise))
    pointsLeft -= share
    const ship_paise = shippingOf(g)
    const pct = g.vendor.commission_pct ?? 12
    const commission = Math.round(g.items_paise * pct / 100)
    const o = await (ShopOrder as any).create({
      number: orderNumber(), checkout_id: checkout._id, user_email: u.email, vendor_id: g.vendor._id, vendor_name: g.vendor.business_name,
      items: g.items.map(({ karma_eligible, ...it }) => it), items_paise: g.items_paise, shipping_paise: ship_paise,
      karma_points: share, karma_paise: pointsValuePaise(share), total_paise: g.items_paise + ship_paise - pointsValuePaise(share),
      commission_pct: pct, commission_paise: commission, vendor_payout_paise: g.items_paise + ship_paise - commission,
      ship_to: ship, delivery_note: str(b.delivery_note, 300), gift: { is_gift: !!b.gift?.is_gift, message: str(b.gift?.message, 200) },
      status: 'placed', history: [{ status: 'placed', at: new Date(), by: 'buyer' }],
    })
    orderIds.push(o._id)
  }
  await (ShopCheckout as any).updateOne({ _id: checkout._id }, { order_ids: orderIds })

  if (mode === 'demo') return NextResponse.json({ checkout_id: String(checkout._id), mode, total_paise: total })
  try {
    const rp = await razorpayCreateOrder(total, String(checkout._id), { checkout: String(checkout._id), email: u.email })
    await (ShopCheckout as any).updateOne({ _id: checkout._id }, { razorpay_order_id: rp.id })
    return NextResponse.json({ checkout_id: String(checkout._id), mode, total_paise: total, razorpay: { key: razorpayKeys()!.id, order_id: rp.id, amount: rp.amount, name: u.name, email: u.email, phone: ship.phone } })
  } catch (e: any) {
    await (ShopCheckout as any).updateOne({ _id: checkout._id }, { status: 'failed' })
    await (ShopOrder as any).updateMany({ checkout_id: checkout._id }, { status: 'cancelled' })
    await refundPoints(u.email, String(checkout._id), points)
    return NextResponse.json({ error: t('We could not start the payment. Please try again in a minute.') }, { status: 502 })
  }
}
