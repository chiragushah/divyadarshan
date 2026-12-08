'use client'
import { Plane, TrainFront, Bus, Hotel, ShoppingBasket } from 'lucide-react'
import { useT } from '@/lib/i18n/client'
import { PARTNERS, CAT_LABEL, goLink, type PartnerCat, type Ctx, type Source } from '@/lib/partners'

const ICON: Record<PartnerCat, any> = { flights: Plane, trains: TrainFront, buses: Bus, hotels: Hotel, groceries: ShoppingBasket }

/** Booking buttons, one row per category, each partner a tracked link. */
export function TravelLinks({ cats = ['trains', 'buses', 'flights', 'hotels'], ctx, src, title }: { cats?: PartnerCat[]; ctx: Ctx; src: Source; title?: string }) {
  const t = useT()
  return (
    <div>
      {title && <h3 className="font-serif" style={{ fontSize: 19, fontWeight: 600, marginBottom: 10 }}>{title}</h3>}
      <div style={{ display: 'grid', gap: 8 }}>
        {cats.map(c => { const Icon = ICON[c]; return (
          <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', padding: '8px 12px', border: '1px solid var(--border, #00000014)', borderRadius: 12, background: 'white' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, minWidth: 92 }}><Icon size={17} color="#C0570A" /> {t(CAT_LABEL[c])}</span>
            <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {PARTNERS.filter(p => p.cat === c).map(p => (
                <a key={p.id} href={goLink(p.id, src, ctx)} target="_blank" rel="noopener sponsored nofollow"
                  style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--crimson, #8B1A1A)', border: '1px solid #8B1A1A33', background: '#8B1A1A0d', borderRadius: 100, padding: '4px 11px', textDecoration: 'none' }}>{p.name}</a>
              ))}
            </span>
          </div>) })}
      </div>
      <Disclosure />
    </div>
  )
}

/** Small store chips for one grocery item. */
export function GroceryChips({ q, src }: { q: string; src: Source }) {
  return (
    <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {PARTNERS.filter(p => p.cat === 'groceries').map(p => (
        <a key={p.id} href={goLink(p.id, src, { q })} target="_blank" rel="noopener sponsored nofollow" onClick={e => e.stopPropagation()}
          style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--crimson, #8B1A1A)', border: '1px solid #8B1A1A33', background: '#8B1A1A0d', borderRadius: 100, padding: '2px 9px', textDecoration: 'none' }}>{p.name}</a>
      ))}
    </span>
  )
}

export function Disclosure() {
  const t = useT()
  return <p style={{ fontSize: 11.5, color: 'var(--muted2, #8a7d70)', marginTop: 8 }}>{t('These open the partner’s own site; prices and bookings are theirs. We may earn a small commission when you book or buy, at no extra cost to you.')}</p>
}
