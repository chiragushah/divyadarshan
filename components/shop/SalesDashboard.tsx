'use client'
// Power BI-style sales dashboard: slicers on top, KPI tiles, charts that filter each other when clicked.
// 'seller' shows a seller their own business; 'admin' shows the whole marketplace with a different set of visuals.
import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { useT } from '@/lib/i18n/client'
import { rupees, STATUS_LABEL, CATEGORIES, type OrderStatus } from '@/lib/shop/config'
import { C } from './ui'
import { Line, Bars, Donut, Kpi } from './charts'

type O = { _id: string; status: OrderStatus; createdAt: string; vendor_name?: string; vendor_id?: string; user_email?: string; items: { title: string; qty: number; price_paise: number; category?: string }[]; items_paise: number; shipping_paise: number; total_paise: number; karma_points: number; karma_paise: number; commission_paise: number; vendor_payout_paise: number; ship_to?: { state?: string } }

const short = (p: number) => p >= 1e7 ? `₹${(p / 1e7).toFixed(1)}L` : p >= 1e5 ? `₹${(p / 1e5).toFixed(1)}k` : rupees(p)

export default function SalesDashboard({ orders, variant }: { orders: O[]; variant: 'seller' | 'admin' }) {
  const t = useT()
  const [days, setDays] = useState(30)
  const [category, setCategory] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [state, setState] = useState<string | null>(null)
  const [seller, setSeller] = useState<string | null>(null)

  const base = useMemo(() => {
    const from = days ? Date.now() - days * 864e5 : 0
    return orders.filter(o => new Date(o.createdAt).getTime() >= from)
  }, [orders, days])
  // Each chart is filtered by every slicer except its own, so clicking one never empties itself.
  const apply = (skip?: string) => base.filter(o =>
    (skip === 'status' || !status || o.status === status) &&
    (skip === 'state' || !state || o.ship_to?.state === state) &&
    (skip === 'seller' || !seller || o.vendor_name === seller) &&
    (skip === 'category' || !category || o.items.some(i => i.category === category)))
  const f = apply()
  const live = f.filter(o => o.status !== 'cancelled')

  const sum = (xs: O[], k: keyof O) => xs.reduce((s, o) => s + (Number(o[k]) || 0), 0)
  const units = live.reduce((s, o) => s + o.items.reduce((a, i) => a + i.qty, 0), 0)
  const trend = useMemo(() => {
    const n = days || 90, m = new Map<string, { v: number; pts: number }>()
    for (let i = n - 1; i >= 0; i--) m.set(new Date(Date.now() - i * 864e5 + 330 * 60e3).toISOString().slice(5, 10), { v: 0, pts: 0 })
    for (const o of live) { const k = new Date(new Date(o.createdAt).getTime() + 330 * 60e3).toISOString().slice(5, 10); const e = m.get(k); if (e) { e.v += variant === 'admin' ? o.items_paise + o.shipping_paise : o.items_paise; e.pts += o.karma_points } }
    return Array.from(m.entries()).map(([x, e]) => ({ x, y: Math.round(e.v / 100), pts: e.pts }))
  }, [live, days, variant])

  const byCat = (() => { const m = new Map<string, number>(); for (const o of apply('category').filter(o => o.status !== 'cancelled')) for (const i of o.items) m.set(i.category || 'Other', (m.get(i.category || 'Other') || 0) + i.price_paise * i.qty); return CATEGORIES.map(c => ({ label: t(c), key: c, value: m.get(c) || 0 })).filter(r => r.value).sort((a, b) => b.value - a.value) })()
  const byStatus = (() => { const m = new Map<string, number>(); for (const o of apply('status')) m.set(o.status, (m.get(o.status) || 0) + 1); return (['paid', 'packed', 'shipped', 'delivered', 'cancelled'] as OrderStatus[]).map(s => ({ label: t(STATUS_LABEL[s]), key: s, value: m.get(s) || 0 })) })()
  const byState = (() => { const m = new Map<string, number>(); for (const o of apply('state').filter(o => o.status !== 'cancelled')) m.set(o.ship_to?.state || '—', (m.get(o.ship_to?.state || '—') || 0) + o.items_paise); return Array.from(m.entries()).map(([k, v]) => ({ label: t(k), key: k, value: v })).sort((a, b) => b.value - a.value).slice(0, 10) })()
  const bySeller = (() => { const m = new Map<string, number>(); for (const o of apply('seller').filter(o => o.status !== 'cancelled')) m.set(o.vendor_name || '—', (m.get(o.vendor_name || '—') || 0) + o.items_paise); return Array.from(m.entries()).map(([k, v]) => ({ label: k, key: k, value: v })).sort((a, b) => b.value - a.value).slice(0, 10) })()
  const topProducts = (() => { const m = new Map<string, number>(); for (const o of live) for (const i of o.items) if (!category || i.category === category) m.set(i.title, (m.get(i.title) || 0) + i.qty); return Array.from(m.entries()).map(([k, v]) => ({ label: k, value: v })).sort((a, b) => b.value - a.value).slice(0, 8) })()
  const buyers = new Set(live.map(o => o.user_email)).size

  const seg = (on: boolean) => ({ padding: '6px 12px', borderRadius: 8, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', border: `1px solid ${on ? C.crimson : C.border}`, background: on ? C.crimson : 'white', color: on ? 'white' : C.muted } as const)
  const card = { background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 } as const
  const h3 = { fontSize: 13.5, fontWeight: 700, margin: '0 0 10px', color: C.ink } as const
  const chips = [category && { k: 'category', v: t(category), clear: () => setCategory(null) }, status && { k: 'status', v: t(STATUS_LABEL[status as OrderStatus]), clear: () => setStatus(null) }, state && { k: 'state', v: t(state), clear: () => setState(null) }, seller && { k: 'seller', v: seller, clear: () => setSeller(null) }].filter(Boolean) as { k: string; v: string; clear: () => void }[]

  return (
    <div>
      <div style={{ ...card, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><span style={{ fontSize: 12, fontWeight: 700, color: C.muted2 }}>{t('Period')}</span>{[7, 30, 90, 0].map(d => <button key={d} style={seg(days === d)} onClick={() => setDays(d)}>{d ? t('{n} days', { n: d }) : t('All time')}</button>)}</div>
        <select value={category || ''} onChange={e => setCategory(e.target.value || null)} aria-label={t('Category')} style={{ padding: '6px 10px', borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12.5 }}><option value="">{t('All categories')}</option>{CATEGORIES.map(c => <option key={c} value={c}>{t(c)}</option>)}</select>
        {chips.map(c => <button key={c.k} onClick={c.clear} style={{ ...seg(true), display: 'inline-flex', alignItems: 'center', gap: 4 }}>{c.v} <X size={12} /></button>)}
        {chips.length > 1 && <button onClick={() => { setCategory(null); setStatus(null); setState(null); setSeller(null) }} style={{ fontSize: 12.5, background: 'none', border: 'none', color: C.crimson, cursor: 'pointer' }}>{t('Clear all')}</button>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 14 }}>
        {variant === 'seller' ? <>
          <Kpi label={t('Sales')} value={short(sum(live, 'items_paise'))} sub={t('{n} orders', { n: live.length })} />
          <Kpi label={t('Units sold')} value={String(units)} color={C.saffron} />
          <Kpi label={t('Average order')} value={live.length ? short(sum(live, 'items_paise') / live.length) : '—'} color={C.blue} />
          <Kpi label={t('Your earnings')} value={short(sum(live, 'vendor_payout_paise'))} sub={t('after commission')} color={C.green} />
          <Kpi label={t('To ship')} value={String(f.filter(o => o.status === 'paid' || o.status === 'packed').length)} sub={t('new and packed')} color={C.purple} />
          <Kpi label={t('Cancelled')} value={String(f.filter(o => o.status === 'cancelled').length)} color="#9B1C1C" />
        </> : <>
          <Kpi label={t('Gross sales (GMV)')} value={short(sum(live, 'items_paise') + sum(live, 'shipping_paise'))} sub={t('{n} orders', { n: live.length })} />
          <Kpi label={t('Commission earned')} value={short(sum(live, 'commission_paise'))} color={C.green} />
          <Kpi label={t('Karma discounts paid')} value={short(sum(live, 'karma_paise'))} sub={t('{n} points', { n: sum(live, 'karma_points') })} color={C.gold} />
          <Kpi label={t('Net revenue')} value={short(sum(live, 'commission_paise') - sum(live, 'karma_paise'))} sub={t('commission − karma')} color={C.blue} />
          <Kpi label={t('Buyers')} value={String(buyers)} color={C.saffron} />
          <Kpi label={t('Active sellers')} value={String(new Set(live.map(o => o.vendor_name)).size)} color={C.purple} />
        </>}
      </div>

      <div style={{ ...card, marginBottom: 14 }}>
        <h3 style={h3}>{variant === 'admin' ? t('Gross sales per day (₹)') : t('Sales per day (₹)')}{chips.length ? ' · ' + chips.map(c => c.v).join(' · ') : ''}</h3>
        <Line data={trend} label={t('Sales per day')} fmt={n => '₹' + n.toLocaleString('en-IN')} color={variant === 'admin' ? C.blue : C.crimson} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 14, marginBottom: 14 }}>
        {variant === 'admin' ? <>
          <div style={card}><h3 style={h3}>{t('Seller leaderboard · click to filter')}</h3><Bars rows={bySeller} active={seller} onPick={k => setSeller(seller === k ? null : k)} fmt={short} color={C.purple} /></div>
          <div style={card}><h3 style={h3}>{t('Share by category · click to filter')}</h3><Donut parts={byCat} active={category} onPick={k => setCategory(category === k ? null : k)} fmt={short} /></div>
          <div style={card}><h3 style={h3}>{t('Karma points used per day')}</h3><Line data={trend.map(d => ({ x: d.x, y: d.pts }))} label={t('Karma points used')} color={C.gold} /></div>
          <div style={card}><h3 style={h3}>{t('Orders by status · click to filter')}</h3><Bars rows={byStatus} active={status} onPick={k => setStatus(status === k ? null : k)} color={C.teal} /></div>
        </> : <>
          <div style={card}><h3 style={h3}>{t('Sales by category · click to filter')}</h3><Bars rows={byCat} active={category} onPick={k => setCategory(category === k ? null : k)} fmt={short} /></div>
          <div style={card}><h3 style={h3}>{t('Orders by status · click to filter')}</h3><Donut parts={byStatus} active={status} onPick={k => setStatus(status === k ? null : k)} /></div>
          <div style={card}><h3 style={h3}>{t('Best sellers (units)')}</h3><Bars rows={topProducts} color={C.saffron} /></div>
        </>}
        <div style={card}><h3 style={h3}>{t('Where buyers are · click to filter')}</h3><Bars rows={byState} active={state} onPick={k => setState(state === k ? null : k)} fmt={short} color={C.green} /></div>
      </div>
      {!orders.length && <p style={{ fontSize: 13, color: C.muted2 }}>{t('Numbers appear here as orders come in.')}</p>}
    </div>
  )
}
