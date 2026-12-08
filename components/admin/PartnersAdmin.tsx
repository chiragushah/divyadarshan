'use client'
import { useEffect, useMemo, useState } from 'react'
import { Handshake, Loader2, X } from 'lucide-react'
import { C, Field, Pill, Section, inputStyle } from '@/components/shop/ui'
import { Bars, Donut, Kpi, Line } from '@/components/shop/charts'
import { PARTNERS, CAT_LABEL, DEAL_STAGES, DEAL_STAGE_LABEL, partnerById, withTracking, type DealStage } from '@/lib/partners'

type Click = { day: string; partner: string; cat: string; src: string; tracked: boolean; n: number }
type Deal = { partner: string; stage: DealStage; network?: string; commission_type?: string; commission?: number; cookie_days?: number; link_template?: string; url_param?: string; contact_name?: string; contact_email?: string; contact_phone?: string; notes?: string; earnings?: { month: string; amount_paise: number; orders?: number }[]; history?: { at: string; stage: string; note?: string }[] }
type Data = { clicks: Click[]; deals: Deal[] }

const SRC_LABEL: Record<string, string> = { plan: 'AI plan page', temple: 'Temple pages', 'puja-plan': 'Puja shopping list', recipe: 'Recipe pages', other: 'Other' }
const rs = (p: number) => '₹' + Math.round(p / 100).toLocaleString('en-IN')
const card = { background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 }

export default function PartnersAdmin() {
  const [d, setD] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<'dash' | 'board' | 'deal' | 'earn'>('dash')
  const [editing, setEditing] = useState<string>('')
  const load = () => fetch('/api/admin/partners').then(r => r.ok ? r.json() : Promise.reject()).then(setD).catch(() => setErr('Could not load partners (admin sign-in needed).'))
  useEffect(() => { load() }, [])
  if (err) return <p role="alert" style={{ color: '#C62828' }}>{err}</p>
  if (!d) return <p style={{ color: C.muted, display: 'flex', gap: 8 }}><Loader2 size={16} className="animate-spin" /> Loading partners…</p>
  const live = d.deals.filter(x => x.stage === 'live').length
  const tabBtn = (k: typeof tab, label: string) => <button type="button" onClick={() => setTab(k)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: tab === k ? C.crimson : 'transparent', color: tab === k ? 'white' : C.ink, fontWeight: 600, cursor: 'pointer' }}>{label}</button>
  return (
    <div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, display: 'flex', gap: 8, alignItems: 'center' }}><Handshake size={20} color={C.saffron} /> Booking &amp; shopping partners</h2>
        <Pill tone={live ? 'green' : 'amber'}>{live ? `${live} partnership${live > 1 ? 's' : ''} earning` : 'No partnership live yet: clicks are counted, nothing is earned'}</Pill>
      </div>
      <div style={{ display: 'flex', gap: 4, background: C.bg2, padding: 4, borderRadius: 10, width: 'fit-content', marginBottom: 16, flexWrap: 'wrap' }}>
        {tabBtn('dash', 'Dashboard')}{tabBtn('board', 'Partnership pipeline')}{tabBtn('deal', 'Partnership details')}{tabBtn('earn', 'Record earnings')}
      </div>
      {tab === 'dash' && <Dashboard d={d} />}
      {tab === 'board' && <Board d={d} reload={load} onEdit={p => { setEditing(p); setTab('deal') }} />}
      {tab === 'deal' && <DealForm d={d} initial={editing} reload={load} />}
      {tab === 'earn' && <Earnings d={d} reload={load} />}
    </div>
  )
}

function Dashboard({ d }: { d: Data }) {
  const [period, setPeriod] = useState(30)
  const [cat, setCat] = useState<string | null>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [partner, setPartner] = useState<string | null>(null)
  const since = new Date(Date.now() - period * 864e5).toISOString().slice(0, 10)
  const rows = d.clicks.filter(c => (!period || c.day >= since) && (!cat || c.cat === cat) && (!src || c.src === src) && (!partner || c.partner === partner))
  const sum = (r: Click[]) => r.reduce((a, c) => a + c.n, 0)
  const group = (key: (c: Click) => string) => { const m = new Map<string, number>(); rows.forEach(c => m.set(key(c), (m.get(key(c)) || 0) + c.n)); return m }
  const byDay = Array.from(group(c => c.day)).sort().map(([x, y]) => ({ x: x.slice(5), y }))
  const byCat = Array.from(group(c => c.cat)).map(([k, v]) => ({ key: k, label: CAT_LABEL[k as keyof typeof CAT_LABEL] || k, value: v }))
  const bySrc = Array.from(group(c => c.src)).map(([k, v]) => ({ key: k, label: SRC_LABEL[k] || k, value: v })).sort((a, b) => b.value - a.value)
  const byPartner = Array.from(group(c => c.partner)).map(([k, v]) => ({ key: k, label: `${partnerById(k)?.name || k} · ${CAT_LABEL[partnerById(k)?.cat || 'groceries']}`, value: v })).sort((a, b) => b.value - a.value).slice(0, 12)
  const earned = d.deals.flatMap(x => (x.earnings || []).filter(e => !partner || x.partner === partner).filter(e => !cat || partnerById(x.partner)?.cat === cat))
  const monthStart = since.slice(0, 7)
  const earnedInPeriod = earned.filter(e => !period || e.month >= monthStart).reduce((a, e) => a + e.amount_paise, 0)
  const trackedClicks = sum(rows.filter(r => r.tracked))
  const filters = [cat && CAT_LABEL[cat as keyof typeof CAT_LABEL], src && SRC_LABEL[src], partner && partnerById(partner)?.name].filter(Boolean)
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ ...card, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.muted2 }}>Period</span>
        {[[7, '7 days'], [30, '30 days'], [90, '90 days'], [0, '12 months']].map(([v, l]) => <button key={v} type="button" onClick={() => setPeriod(v as number)} style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${C.border}`, background: period === v ? C.crimson : 'white', color: period === v ? 'white' : C.ink, fontWeight: 600, cursor: 'pointer' }}>{l}</button>)}
        {filters.length > 0 && <button type="button" onClick={() => { setCat(null); setSrc(null); setPartner(null) }} style={{ marginLeft: 'auto', border: 'none', background: 'none', color: C.crimson, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', gap: 4, alignItems: 'center' }}><X size={14} /> Clear filters: {filters.join(', ')}</button>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <Kpi label="Clicks to partners" value={sum(rows).toLocaleString('en-IN')} />
        <Kpi label="With our tracking" value={sum(rows) ? `${Math.round((100 * trackedClicks) / sum(rows))}%` : '—'} sub="clicks that can earn" color={C.green} />
        <Kpi label="Earnings recorded" value={rs(earnedInPeriod)} sub="from partner reports" color={C.saffron} />
        <Kpi label="Earning per click" value={trackedClicks ? '₹' + (earnedInPeriod / 100 / trackedClicks).toFixed(2) : '—'} color={C.purple} />
        <Kpi label="Live partnerships" value={String(d.deals.filter(x => x.stage === 'live').length)} sub={`${d.deals.length} in the pipeline`} color={C.blue} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 12 }}>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Clicks per day</h3><Line label="Clicks" data={byDay} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>What people book · click to filter</h3><Donut parts={byCat} active={cat} onPick={k => setCat(cat === k ? null : k)} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Partners · click to filter</h3><Bars rows={byPartner} active={partner} onPick={k => setPartner(partner === k ? null : k)} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Where on the site · click to filter</h3><Bars rows={bySrc} active={src} onPick={k => setSrc(src === k ? null : k)} color={C.saffron} /></div>
      </div>
    </div>
  )
}

function Board({ d, reload, onEdit }: { d: Data; reload: () => void; onEdit: (p: string) => void }) {
  const [local, setLocal] = useState<Record<string, DealStage>>({})
  const [drag, setDrag] = useState<string | null>(null)
  const [over, setOver] = useState<DealStage | null>(null)
  const [ask, setAsk] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [msg, setMsg] = useState('')
  const stage = (x: Deal) => local[x.partner] || x.stage
  const clicks30 = useMemo(() => { const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10); const m = new Map<string, number>(); d.clicks.filter(c => c.day >= since).forEach(c => m.set(c.partner, (m.get(c.partner) || 0) + c.n)); return m }, [d])
  async function move(p: string, to: DealStage, n?: string) {
    if (to === 'paused' && !n) { setAsk(p); setNote(''); return }
    const prev = local[p]; setLocal(x => ({ ...x, [p]: to })); setMsg('')
    const r = await fetch('/api/admin/partners', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ partner: p, stage: to, note: n }) })
    if (!r.ok) { setLocal(x => { const y = { ...x }; if (prev) y[p] = prev; else delete y[p]; return y }); setMsg((await r.json().catch(() => ({}))).error || 'Could not move'); return }
    setAsk(null); reload()
  }
  const missing = PARTNERS.filter(p => !d.deals.some(x => x.partner === p.id))
  return (
    <div>
      <p style={{ fontSize: 13.5, color: C.muted, marginBottom: 10 }}>Drag a card to change its stage. A partnership can go Live only once its tracking link or parameter is saved; pausing asks for a reason. Click a card to edit it.</p>
      {msg && <p role="alert" style={{ color: '#C62828', fontSize: 14, marginBottom: 8 }}>{msg}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(200px, 1fr))', gap: 10, overflowX: 'auto' }}>
        {DEAL_STAGES.map(col => (
          <div key={col} onDragOver={e => { e.preventDefault(); setOver(col) }} onDragLeave={() => setOver(null)}
            onDrop={e => { e.preventDefault(); setOver(null); const x = d.deals.find(y => y.partner === drag); setDrag(null); if (x && stage(x) !== col) move(x.partner, col) }}
            style={{ background: over === col ? '#FFF5E6' : C.bg2, borderRadius: 12, padding: 10, minHeight: 240, border: `1.5px dashed ${over === col ? C.saffron : 'transparent'}` }}>
            <div style={{ fontWeight: 700, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>{DEAL_STAGE_LABEL[col]} <span style={{ color: C.muted2 }}>{d.deals.filter(x => stage(x) === col).length}</span></div>
            {d.deals.filter(x => stage(x) === col).map(x => { const p = partnerById(x.partner); const earned = (x.earnings || []).reduce((a, e) => a + e.amount_paise, 0); return (
              <div key={x.partner} draggable onDragStart={() => setDrag(x.partner)} onDragEnd={() => { setDrag(null); setOver(null) }} onClick={() => onEdit(x.partner)}
                style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 10, padding: 10, marginBottom: 8, cursor: 'grab', fontSize: 13.5 }}>
                <div style={{ fontWeight: 700 }}>{p?.name} <span style={{ fontWeight: 500, color: C.muted2 }}>· {CAT_LABEL[p?.cat || 'groceries']}</span></div>
                <div style={{ color: C.muted }}>{x.network || '—'}{x.commission != null ? ` · ${x.commission_type === 'per_order' ? '₹' + x.commission + '/order' : x.commission + '%'}` : ''}</div>
                <div style={{ color: C.muted, marginTop: 2 }}>{clicks30.get(x.partner) || 0} clicks in 30 days{earned ? ` · ${rs(earned)} earned` : ''}</div>
              </div>) })}
          </div>
        ))}
      </div>
      {missing.length > 0 && <p style={{ fontSize: 13, color: C.muted, marginTop: 12 }}>Not yet in the pipeline: {missing.map(p => `${p.name} (${CAT_LABEL[p.cat]})`).join(', ')}. Add them under Partnership details.</p>}
      {ask && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: '#0006', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'white', borderRadius: 14, padding: 20, width: 'min(440px, 92vw)' }}>
            <h3 style={{ fontWeight: 700, fontSize: 18 }}>Pause {partnerById(ask)?.name}</h3>
            <Field label="Why is it paused?" required><textarea value={note} onChange={e => setNote(e.target.value)} rows={3} style={inputStyle(false)} /></Field>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
              <button type="button" className="btn btn-ghost" onClick={() => setAsk(null)}>Cancel</button>
              <button type="button" className="btn btn-primary" disabled={note.trim().length < 3} onClick={() => move(ask, 'paused', note.trim())}>Pause</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const EMPTY = { partner: '', network: '', commission_type: 'percent', commission: '', cookie_days: '', link_template: '', url_param: '', contact_name: '', contact_email: '', contact_phone: '', notes: '' }

function DealForm({ d, initial, reload }: { d: Data; initial: string; reload: () => void }) {
  const fill = (p: string) => { const x = d.deals.find(y => y.partner === p); return x ? { ...EMPTY, ...Object.fromEntries(Object.entries(x).map(([k, v]) => [k, v == null ? '' : String(v)])), partner: p } : { ...EMPTY, partner: p } }
  const [f, setF] = useState<Record<string, string>>(fill(initial))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k: string, v: string) => { setF(x => ({ ...x, [k]: v })); setErrors(e => { const n = { ...e }; delete n[k]; return n }) }
  const p = partnerById(f.partner)
  const preview = p ? withTracking(p.url({ to: 'Varanasi', q: 'jaggery' }), { link_template: f.link_template, url_param: f.url_param }) : ''
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg('')
    const er: Record<string, string> = {}
    if (!f.partner) er.partner = 'Choose a partner'
    if (f.network.trim().length < 2) er.network = 'Name the network, or “Direct”'
    if (f.link_template && !f.link_template.includes('{url}')) er.link_template = 'Put {url} where the partner address goes'
    if (f.url_param && !/^[\w.-]+=[\w.%-]+$/.test(f.url_param)) er.url_param = 'Like tag=yourid-21'
    if (f.contact_email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.contact_email)) er.contact_email = 'Enter a valid email'
    setErrors(er); if (Object.keys(er).length) { setMsg('Please check the highlighted fields.'); return }
    setBusy(true)
    const r = await fetch('/api/admin/partners', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
    const j = await r.json().catch(() => ({})); setBusy(false)
    if (!r.ok) { setErrors(j.errors || {}); setMsg(j.error || 'Could not save'); return }
    setMsg(`Saved ${p?.name}. It is on the pipeline board${d.deals.some(x => x.partner === f.partner) ? '' : ' under Prospect'}.`); reload()
  }
  return (
    <form onSubmit={submit} noValidate style={{ maxWidth: 820 }}>
      <Section n={1} title="Partner" sub="Which booking or shopping site this partnership is for." done={!!f.partner}>
        <Field label="Partner" required error={errors.partner}>
          <select value={f.partner} onChange={e => { setF(fill(e.target.value)); setErrors({}) }} style={inputStyle(!!errors.partner)}>
            <option value="">Choose…</option>
            {(['flights', 'trains', 'buses', 'hotels', 'groceries'] as const).map(c => <optgroup key={c} label={CAT_LABEL[c]}>{PARTNERS.filter(x => x.cat === c).map(x => <option key={x.id} value={x.id}>{x.name}{d.deals.some(y => y.partner === x.id) ? ' (in pipeline)' : ''}</option>)}</optgroup>)}
          </select>
        </Field>
      </Section>
      <Section n={2} title="Terms" sub="As agreed with the partner or affiliate network." done={f.network.length >= 2}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, alignItems: 'start' }}>
          <Field label="Network" required error={errors.network} hint="e.g. Cuelinks, vCommission, Admitad, EarnKaro, Direct"><input value={f.network} onChange={e => set('network', e.target.value)} style={inputStyle(!!errors.network)} /></Field>
          <Field label="Commission type"><select value={f.commission_type} onChange={e => set('commission_type', e.target.value)} style={inputStyle(false)}><option value="percent">% of order</option><option value="per_order">₹ per order or install</option></select></Field>
          <Field label={f.commission_type === 'percent' ? 'Commission (%)' : 'Commission (₹ per order)'} error={errors.commission}><input inputMode="decimal" value={f.commission} onChange={e => set('commission', e.target.value.replace(/[^\d.]/g, ''))} style={inputStyle(!!errors.commission)} /></Field>
          <Field label="Cookie window (days)" error={errors.cookie_days} hint="How long after the click a booking still counts"><input inputMode="numeric" value={f.cookie_days} onChange={e => set('cookie_days', e.target.value.replace(/\D/g, ''))} style={inputStyle(!!errors.cookie_days)} /></Field>
        </div>
      </Section>
      <Section n={3} title="Tracking" sub="Fill one of the two. Our /go links add it automatically once the partnership is marked Live." done={!!(f.link_template || f.url_param)}>
        <Field label="Network deeplink template" error={errors.link_template} hint="From the network’s link tool, with {url} where the partner address goes"><input value={f.link_template} placeholder="https://linksredirect.com/?cid=12345&source=linkkit&url={url}" onChange={e => set('link_template', e.target.value.trim())} style={inputStyle(!!errors.link_template)} /></Field>
        <div style={{ marginTop: 10 }}><Field label="Or a parameter to add" error={errors.url_param} hint="For direct programmes, e.g. Amazon Associates"><input value={f.url_param} placeholder="tag=divyadarsha-21" onChange={e => set('url_param', e.target.value.trim())} style={inputStyle(!!errors.url_param)} /></Field></div>
        {p && (f.link_template || f.url_param) && <p style={{ fontSize: 12.5, color: C.muted, marginTop: 10, overflowWrap: 'anywhere' }}>Example link: <code>{preview}</code></p>}
      </Section>
      <Section n={4} title="Contact and notes" sub="Who to speak to about payouts and offers.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, alignItems: 'start' }}>
          <Field label="Contact name"><input value={f.contact_name} onChange={e => set('contact_name', e.target.value)} style={inputStyle(false)} /></Field>
          <Field label="Email" error={errors.contact_email}><input type="email" value={f.contact_email} onChange={e => set('contact_email', e.target.value)} style={inputStyle(!!errors.contact_email)} /></Field>
          <Field label="Phone" error={errors.contact_phone}><input value={f.contact_phone} onChange={e => set('contact_phone', e.target.value)} style={inputStyle(!!errors.contact_phone)} /></Field>
        </div>
        <div style={{ marginTop: 10 }}><Field label="Notes"><textarea rows={3} value={f.notes} onChange={e => set('notes', e.target.value)} style={inputStyle(false)} /></Field></div>
      </Section>
      {msg && <p role="status" style={{ fontSize: 14, marginBottom: 10, color: msg.startsWith('Saved') ? '#166534' : '#C62828' }}>{msg}</p>}
      <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save partnership'}</button>
    </form>
  )
}

function Earnings({ d, reload }: { d: Data; reload: () => void }) {
  const lastMonth = (() => { const t = new Date(); t.setUTCDate(1); t.setUTCMonth(t.getUTCMonth() - 1); return t.toISOString().slice(0, 7) })()
  const [f, setF] = useState({ partner: '', month: lastMonth, amount: '', orders: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [msg, setMsg] = useState('')
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg('')
    const er: Record<string, string> = {}
    if (!f.partner) er.partner = 'Choose a partner'
    if (!/^\d{4}-\d{2}$/.test(f.month)) er.month = 'Choose the month'
    if (f.amount === '' || !(Number(f.amount) >= 0)) er.amount = 'Enter the amount in rupees'
    setErrors(er); if (Object.keys(er).length) return
    const r = await fetch('/api/admin/partners', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ partner: f.partner, earning: { month: f.month, amount: f.amount, orders: f.orders } }) })
    const j = await r.json().catch(() => ({}))
    if (!r.ok) { setErrors(j.errors || {}); setMsg(j.error || 'Could not save'); return }
    setMsg('Saved.'); setF({ ...f, amount: '', orders: '' }); reload()
  }
  const rows = d.deals.flatMap(x => (x.earnings || []).map(e => ({ ...e, partner: x.partner }))).sort((a, b) => b.month.localeCompare(a.month))
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, alignItems: 'start' }}>
      <form onSubmit={submit} noValidate style={{ ...card, display: 'grid', gap: 12 }}>
        <p style={{ fontSize: 14, color: C.muted }}>Copy each month’s confirmed earnings from the partner or network dashboard. Recording the same month again replaces it.</p>
        <Field label="Partner" required error={errors.partner}><select value={f.partner} onChange={e => setF({ ...f, partner: e.target.value })} style={inputStyle(!!errors.partner)}><option value="">Choose…</option>{d.deals.map(x => <option key={x.partner} value={x.partner}>{partnerById(x.partner)?.name} · {CAT_LABEL[partnerById(x.partner)?.cat || 'groceries']}</option>)}</select></Field>
        <Field label="Month" required error={errors.month}><input type="month" value={f.month} onChange={e => setF({ ...f, month: e.target.value })} style={inputStyle(!!errors.month)} /></Field>
        <Field label="Confirmed earnings (₹)" required error={errors.amount}><input inputMode="decimal" value={f.amount} onChange={e => setF({ ...f, amount: e.target.value.replace(/[^\d.]/g, '') })} style={inputStyle(!!errors.amount)} /></Field>
        <Field label="Orders or bookings" error={errors.orders}><input inputMode="numeric" value={f.orders} onChange={e => setF({ ...f, orders: e.target.value.replace(/\D/g, '') })} style={inputStyle(!!errors.orders)} /></Field>
        {msg && <p role="status" style={{ fontSize: 14, color: msg === 'Saved.' ? '#166534' : '#C62828' }}>{msg}</p>}
        {d.deals.length === 0 ? <p style={{ fontSize: 13.5, color: C.muted }}>Add a partnership first.</p> : <button type="submit" className="btn btn-primary">Record earnings</button>}
      </form>
      <div style={card}>
        <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Recorded</h3>
        {rows.length === 0 ? <p style={{ fontSize: 13.5, color: C.muted }}>Nothing yet.</p> : (
          <table style={{ width: '100%', fontSize: 13.5, borderCollapse: 'collapse' }}>
            <thead><tr><th style={{ textAlign: 'left' }}>Month</th><th style={{ textAlign: 'left' }}>Partner</th><th style={{ textAlign: 'right' }}>Orders</th><th style={{ textAlign: 'right' }}>Earned</th></tr></thead>
            <tbody>{rows.map(r => <tr key={r.partner + r.month} style={{ borderTop: `1px solid ${C.border}` }}><td style={{ padding: '6px 0' }}>{r.month}</td><td>{partnerById(r.partner)?.name}</td><td style={{ textAlign: 'right' }}>{r.orders ?? '—'}</td><td style={{ textAlign: 'right' }}>{rs(r.amount_paise)}</td></tr>)}</tbody>
          </table>
        )}
      </div>
    </div>
  )
}
