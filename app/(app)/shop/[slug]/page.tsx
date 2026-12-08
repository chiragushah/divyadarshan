import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Truck, ShieldCheck, Sparkles, Store } from 'lucide-react'
import connectDB from '@/lib/mongodb/connect'
import { ShopProduct, ShopVendor } from '@/models/Shop'
import { getT, getLang } from '@/lib/i18n/server'
import { rupees, MAX_REDEEM_PCT, FREE_SHIPPING_FROM_PAISE, SHIPPING_PAISE } from '@/lib/shop/config'
import { getFestival } from '@/lib/data/festivals'
import { festivalL } from '@/lib/i18n/content'
import AddToBasket from '@/components/shop/AddToBasket'

export const dynamic = 'force-dynamic'

async function load(slug: string) {
  await connectDB()
  const p = await (ShopProduct as any).findOne({ slug, status: 'live' }).lean()
  if (!p) return null
  const v = await (ShopVendor as any).findOne({ _id: p.vendor_id, status: 'approved' }).lean()
  return v ? { p, v } : null
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const d = await load(params.slug).catch(() => null)
  if (!d) return { title: getT()('Pooja Store') }
  const lang = getLang()
  return { title: (lang === 'hi' && d.p.title_hi) || d.p.title, description: d.p.short }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const d = await load(params.slug)
  if (!d) notFound()
  const { p, v } = d
  const t = getT(), lang = getLang()
  const title = (lang === 'hi' && p.title_hi) || p.title
  const description = (lang === 'hi' && p.description_hi) || p.description
  const off = p.mrp_paise > p.price_paise ? Math.round((1 - p.price_paise / p.mrp_paise) * 100) : 0
  const fests = (p.festivals || []).map((s: string) => getFestival(s)).filter(Boolean).map((f: any) => festivalL(f, lang))
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Link href="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--muted)', textDecoration: 'none', marginBottom: 16 }}><ArrowLeft size={15} /> {t('Pooja Store')}</Link>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
        <div>
          <div style={{ aspectRatio: '1 / 1', borderRadius: 16, background: `#F8F4EE center / cover no-repeat`, backgroundImage: p.images?.[0] ? `url("${p.images[0]}")` : undefined, border: '1px solid #E8E0D4' }} role="img" aria-label={title} />
          {p.images?.length > 1 && (
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              {p.images.slice(1, 6).map((u: string) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" style={{ width: 64, height: 64, borderRadius: 10, background: `center / cover no-repeat url("${u}")`, border: '1px solid #E8E0D4' }} aria-label={t('Open photo')} />)}
            </div>
          )}
        </div>
        <div>
          <div style={{ fontSize: 12.5, color: 'var(--muted2)' }}>{t(p.category)}</div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(24px,3.5vw,32px)', fontWeight: 600, lineHeight: 1.2, marginTop: 4 }}>{title}</h1>
          <p style={{ fontSize: 15, color: 'var(--muted)', marginTop: 8 }}>{p.short}</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 16 }}>
            <strong style={{ fontSize: 28 }}>{rupees(p.price_paise)}</strong>
            {off > 0 && <><s style={{ color: 'var(--muted2)' }}>{t('MRP {p}', { p: rupees(p.mrp_paise) })}</s><span style={{ color: '#166534', fontWeight: 700 }}>{t('{n}% off', { n: off })}</span></>}
          </div>
          {p.karma_eligible !== false && (
            <p style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: '#8A5A00', background: '#FFF6E0', padding: '7px 11px', borderRadius: 10, marginTop: 12 }}>
              <Sparkles size={15} /> {t('Use karma points for up to {p}% of the price, and earn 1 point for every ₹10 you pay.', { p: MAX_REDEEM_PCT })}
            </p>
          )}
          <AddToBasket item={{ slug: p.slug, title, image: p.images?.[0] || '', price_paise: p.price_paise, vendor_name: v.business_name, karma_eligible: p.karma_eligible !== false }} stock={p.stock} />
          <div style={{ display: 'grid', gap: 8, marginTop: 18, fontSize: 13.5, color: 'var(--muted)' }}>
            <span style={{ display: 'flex', gap: 8 }}><Truck size={16} /> {t('Ships in {n} days. Delivery ₹{fee}, free on orders of ₹{min} or more from this seller.', { n: v.dispatch_days || 2, fee: SHIPPING_PAISE / 100, min: FREE_SHIPPING_FROM_PAISE / 100 })}</span>
            <span style={{ display: 'flex', gap: 8 }}><Store size={16} /> {t('Sold by {seller}, {city}', { seller: v.business_name, city: [v.address?.city, t(v.address?.state || '')].filter(Boolean).join(', ') })}</span>
            <span style={{ display: 'flex', gap: 8 }}><ShieldCheck size={16} /> {t('Paid securely online. If a seller cannot ship, your money and points are returned.')}</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginTop: 28 }}>
        <section className="card card-p">
          <h2 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{t('About this item')}</h2>
          <p style={{ fontSize: 14.5, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{description}</p>
          {p.weight_g ? <p style={{ fontSize: 13, color: 'var(--muted2)', marginTop: 10 }}>{t('Packed weight: {g} g', { g: p.weight_g })}</p> : null}
        </section>
        {(p.contents?.length || fests.length) ? (
          <section className="card card-p">
            {p.contents?.length ? <><h2 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{t('What is in the box')}</h2>
              <ul style={{ paddingLeft: 18, fontSize: 14.5, lineHeight: 1.8 }}>{p.contents.map((c: string) => <li key={c}>{c}</li>)}</ul></> : null}
            {fests.length ? <p style={{ fontSize: 13.5, marginTop: 12 }}>{t('Used for')}: {fests.map((f: any, i: number) => <span key={f.slug}>{i ? ', ' : ''}<Link href={`/festivals/${f.slug}`} style={{ color: 'var(--crimson)', fontWeight: 600 }}>{f.name}</Link></span>)}</p> : null}
          </section>
        ) : null}
      </div>
      {v.about && <section className="card card-p" style={{ marginTop: 20 }}><h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{t('About the seller')}</h2><p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{v.about}</p></section>}
    </div>
  )
}
