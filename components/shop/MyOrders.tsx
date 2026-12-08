'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Package, Truck, Loader2 } from 'lucide-react'
import { useT, useLang } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'
import { rupees, STATUS_LABEL, type OrderStatus } from '@/lib/shop/config'
import { C, Pill, statusTone } from './ui'

const STEPS: OrderStatus[] = ['paid', 'packed', 'shipped', 'delivered']

export default function MyOrders() {
  const t = useT(), lang = useLang()
  const [orders, setOrders] = useState<any[] | null>(null)
  useEffect(() => { fetch('/api/shop/orders').then(r => r.json()).then(j => setOrders(j.orders || [])).catch(() => setOrders([])) }, [])
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <h1 className="font-serif" style={{ fontSize: 30, fontWeight: 600 }}>{t('My orders')}</h1>
        <Link href="/shop" style={{ color: C.crimson, fontWeight: 700, fontSize: 14 }}>{t('Pooja Store')}</Link>
      </div>
      {orders === null ? <Loader2 size={22} style={{ animation: 'spin 1s linear infinite', color: C.muted2 }} /> : orders.length === 0 ? (
        <div className="card card-p" style={{ textAlign: 'center' }}><Package size={30} color={C.saffron} /><p style={{ marginTop: 8 }}>{t('No orders yet.')}</p></div>
      ) : orders.map(o => {
        const at = STEPS.indexOf(o.status)
        return (
          <div key={o._id} className="card card-p" style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'baseline' }}>
              <div><strong>{o.number}</strong> <span style={{ color: C.muted, fontSize: 13 }}>· {fmtDate(new Date(o.createdAt), lang)} · {t('from {seller}', { seller: o.vendor_name })}</span></div>
              <Pill tone={statusTone(o.status)}>{t(STATUS_LABEL[o.status as OrderStatus])}</Pill>
            </div>
            {o.status !== 'cancelled' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, margin: '14px 0 6px' }} aria-label={t('Order progress')}>
                {STEPS.map((s, i) => (
                  <div key={s}>
                    <div style={{ height: 6, borderRadius: 3, background: i <= at ? C.green : C.bg2 }} />
                    <div style={{ fontSize: 11.5, marginTop: 4, color: i <= at ? C.ink : C.muted2, fontWeight: i === at ? 700 : 400 }}>{t(STATUS_LABEL[s])}</div>
                  </div>
                ))}
              </div>
            )}
            {o.tracking?.awb && (
              <p style={{ fontSize: 13.5, display: 'flex', gap: 6, alignItems: 'center', marginTop: 6 }}><Truck size={15} /> {t('{courier}, tracking number {awb}', { courier: o.tracking.courier, awb: o.tracking.awb })}{o.tracking.url && <> · <a href={o.tracking.url} target="_blank" rel="noopener noreferrer" style={{ color: C.crimson }}>{t('Track')}</a></>}</p>
            )}
            {o.status === 'cancelled' && o.history?.length > 0 && <p style={{ fontSize: 13, color: '#9B1C1C', marginTop: 6 }}>{o.history[o.history.length - 1].note || t('Cancelled')} · {t('Any payment and points have been returned.')}</p>}
            <div style={{ marginTop: 10, display: 'grid', gap: 6 }}>
              {o.items.map((it: any) => (
                <div key={it.slug} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                  <Link href={`/shop/${it.slug}`} style={{ color: C.ink }}>{it.title} × {it.qty}</Link><span>{rupees(it.price_paise * it.qty)}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 16, fontSize: 13.5, marginTop: 8, color: C.muted, flexWrap: 'wrap' }}>
              {o.karma_points > 0 && <span style={{ color: C.green }}>{t('{n} points used (−{p})', { n: o.karma_points, p: rupees(o.karma_paise) })}</span>}
              <span>{t('Delivery')}: {o.shipping_paise ? rupees(o.shipping_paise) : t('Free')}</span>
              <strong style={{ color: C.ink }}>{t('Paid')}: {rupees(o.total_paise)}</strong>
            </div>
            {o.demo && <p style={{ fontSize: 12, color: C.muted2, marginTop: 4 }}>{t('Test order: no money was charged.')}</p>}
          </div>
        )
      })}
    </div>
  )
}
