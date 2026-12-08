'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, ShoppingBasket, Sparkles, Loader2, Store } from 'lucide-react'
import { useT, useLang } from '@/lib/i18n/client'
import { rupees, MAX_REDEEM_PCT } from '@/lib/shop/config'
import { useCart, addToCart } from './cart'
import { C } from './ui'
import toast from 'react-hot-toast'

interface Item { slug: string; title: string; title_hi?: string; category: string; short: string; images: string[]; price_paise: number; mrp_paise: number; vendor_name: string; karma_eligible: boolean; stock: number }

export default function ShopClient({ categories, festivals, initial }: { categories: string[]; festivals: { slug: string; name: string; emoji: string; days: number }[]; initial: { q: string; category: string; festival: string } }) {
  const t = useT(), lang = useLang()
  const cart = useCart()
  const [q, setQ] = useState(initial.q), [qLive, setQLive] = useState(initial.q)
  const [category, setCategory] = useState(initial.category), [festival, setFestival] = useState(initial.festival)
  const [sort, setSort] = useState('popular')
  const [items, setItems] = useState<Item[] | null>(null), [counts, setCounts] = useState<Record<string, number>>({})
  useEffect(() => { const h = setTimeout(() => setQ(qLive), 350); return () => clearTimeout(h) }, [qLive])
  useEffect(() => {
    setItems(null)
    const p = new URLSearchParams({ sort, limit: '48' })
    if (q) p.set('q', q); if (category) p.set('category', category); if (festival) p.set('festival', festival)
    fetch('/api/shop/products?' + p).then(r => r.json()).then(j => { setItems(j.items || []); if (!category && !festival && !q) setCounts(Object.fromEntries((j.categories || []).map((c: any) => [c.name, c.n]))) }).catch(() => setItems([]))
  }, [q, category, festival, sort])
  const inCart = cart.reduce((s, l) => s + l.qty, 0)
  const chip = (on: boolean) => ({ padding: '7px 14px', borderRadius: 100, fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' as const, border: `1.5px solid ${on ? C.crimson : '#00000018'}`, background: on ? C.crimson : 'white', color: on ? 'white' : C.ink })

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg,#5C0F0F,#8B1A1A 55%,#C0570A)', color: 'white', padding: '34px 24px 30px' }}>
        <div className="max-w-6xl mx-auto">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <h1 className="font-serif" style={{ fontSize: 'clamp(28px,4.5vw,40px)', fontWeight: 600, color: 'white', lineHeight: 1.15 }}>{t('Pooja Store')}</h1>
              <p style={{ fontSize: 15, opacity: .92, maxWidth: 560, marginTop: 8, lineHeight: 1.6 }}>{t('Puja samagri, diyas, idols and festival kits from trusted sellers and temple stores.')}</p>
              <p style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12, background: 'rgba(255,215,0,.18)', border: '1px solid rgba(255,215,0,.5)', padding: '6px 12px', borderRadius: 100, fontSize: 13.5, fontWeight: 600 }}>
                <Sparkles size={15} color="#FFD700" /> {t('Pay up to {p}% of your order with karma points. 100 points = ₹10.', { p: MAX_REDEEM_PCT })}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link href="/shop/orders" style={{ color: 'white', fontSize: 13.5, fontWeight: 600, padding: '9px 14px', border: '1.5px solid rgba(255,255,255,.6)', borderRadius: 10, textDecoration: 'none' }}>{t('My orders')}</Link>
              <Link href="/shop/cart" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', color: C.crimson, fontSize: 14, fontWeight: 700, padding: '9px 16px', borderRadius: 10, textDecoration: 'none' }}>
                <ShoppingBasket size={17} /> {t('Basket')}{inCart ? ` (${inCart})` : ''}
              </Link>
            </div>
          </div>
          <div style={{ position: 'relative', marginTop: 18, maxWidth: 620 }}>
            <Search size={17} style={{ position: 'absolute', left: 13, top: 13, color: C.muted2 }} />
            <input value={qLive} onChange={e => setQLive(e.target.value)} placeholder={t('Search diyas, agarbatti, Ganesh idol, puja thali…')} aria-label={t('Search the store')}
              style={{ width: '100%', padding: '12px 14px 12px 40px', borderRadius: 12, border: 'none', fontSize: 15, color: C.ink }} />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {festivals.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.muted, marginBottom: 8 }}>{t('Shop for the coming festivals')}</div>
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
              {festivals.map(f => (
                <button key={f.slug} style={chip(festival === f.slug)} onClick={() => setFestival(festival === f.slug ? '' : f.slug)}>
                  {f.emoji} {f.name} <span style={{ opacity: .7, fontWeight: 500 }}>· {f.days === 0 ? t('today') : t('in {n} days', { n: f.days })}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginBottom: 14 }}>
          <button style={chip(!category)} onClick={() => setCategory('')}>{t('All')}</button>
          {categories.map(c => <button key={c} style={chip(category === c)} onClick={() => setCategory(category === c ? '' : c)}>{t(c)}{counts[c] ? ` · ${counts[c]}` : ''}</button>)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: C.muted }}>{items ? t('{n} items', { n: items.length }) : ''}</span>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label={t('Sort')} style={{ padding: '7px 10px', borderRadius: 8, border: '1px solid #00000022', fontSize: 13 }}>
            <option value="popular">{t('Most popular')}</option><option value="new">{t('Newest')}</option>
            <option value="price_asc">{t('Price: low to high')}</option><option value="price_desc">{t('Price: high to low')}</option>
          </select>
        </div>

        {items === null ? <div style={{ padding: 40, textAlign: 'center' }}><Loader2 size={22} style={{ animation: 'spin 1s linear infinite', color: C.muted2 }} /></div>
          : items.length === 0 ? (
            <div style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 28, textAlign: 'center' }}>
              <Store size={28} color={C.saffron} />
              <p style={{ fontWeight: 700, marginTop: 8 }}>{q || category || festival ? t('Nothing matches yet.') : t('The first sellers are being approved.')}</p>
              <p style={{ fontSize: 14, color: C.muted, marginTop: 4 }}>{t('Sell puja items? Open your shop on DivyaDarshanam.')} <Link href="/vendor" style={{ color: C.crimson, fontWeight: 700 }}>{t('Become a seller')}</Link></p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
              {items.map(p => {
                const title = lang === 'hi' && p.title_hi ? p.title_hi : p.title
                const off = p.mrp_paise > p.price_paise ? Math.round((1 - p.price_paise / p.mrp_paise) * 100) : 0
                return (
                  <div key={p.slug} style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <Link href={`/shop/${p.slug}`} style={{ display: 'block', aspectRatio: '1 / 1', background: `${C.bg2} center / cover no-repeat`, backgroundImage: p.images?.[0] ? `url("${p.images[0]}")` : undefined }} aria-label={title} />
                    <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
                      <span style={{ fontSize: 11.5, color: C.muted2 }}>{t(p.category)}</span>
                      <Link href={`/shop/${p.slug}`} style={{ fontWeight: 700, fontSize: 14.5, color: C.ink, textDecoration: 'none', lineHeight: 1.3 }}>{title}</Link>
                      <span style={{ fontSize: 12, color: C.muted }}>{t('by {seller}', { seller: p.vendor_name })}</span>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 'auto', paddingTop: 6 }}>
                        <strong style={{ fontSize: 16 }}>{rupees(p.price_paise)}</strong>
                        {off > 0 && <><s style={{ fontSize: 12.5, color: C.muted2 }}>{rupees(p.mrp_paise)}</s><span style={{ fontSize: 12, color: C.green, fontWeight: 700 }}>{t('{n}% off', { n: off })}</span></>}
                      </div>
                      <button onClick={() => { addToCart({ slug: p.slug, title, image: p.images?.[0] || '', price_paise: p.price_paise, vendor_name: p.vendor_name, karma_eligible: p.karma_eligible }); toast.success(t('Added to your basket')) }}
                        style={{ marginTop: 6, padding: '8px 0', borderRadius: 8, border: 'none', background: C.crimson, color: 'white', fontWeight: 700, fontSize: 13.5, cursor: 'pointer' }}>{t('Add to basket')}</button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        <p style={{ fontSize: 12.5, color: C.muted2, marginTop: 22 }}>{t('Items are sold and shipped by independent sellers approved by DivyaDarshanam.')} <Link href="/vendor" style={{ color: C.crimson }}>{t('Sell on DivyaDarshanam')}</Link></p>
      </div>
    </div>
  )
}
