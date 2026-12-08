'use client'
import { useEffect, useMemo, useState } from 'react'
import { Crown, Loader2, X } from 'lucide-react'
import { C, Field, Pill, inputStyle } from '@/components/shop/ui'
import { Bars, Donut, Kpi, Line } from '@/components/shop/charts'
import { FOLLOW_UP_STAGES, FOLLOW_UP_LABEL, RENEW_WINDOW_DAYS, type FollowUp } from '@/lib/membership'
import { CHALLENGES } from '@/lib/challenges'

type Member = { _id: string; email: string; name: string; phone: string; city: string; state: string; since: string; expires_at: string; follow_up: FollowUp; follow_note: string; total_paid_paise: number; periods: { from: string; to: string; source: string; paid_paise: number }[]; updatedAt: string }
type Order = { member_email: string; buyer_email: string; gift: boolean; total_paise: number; karma_points: number; state: string; city: string; method: string; paid_at: string }
type Ref = { referrer_email: string; referee_email: string; rewarded: boolean; member_reward: boolean; createdAt: string }
type Data = { members: Member[]; orders: Order[]; referrals: Ref[]; challenges: { _id: string; joined: number; completed: number }[]; payments: string; gating: boolean }

const rs = (p: number) => '₹' + Math.round(p / 100).toLocaleString('en-IN')
const month = (d: string) => d.slice(0, 7)
const DAY = 864e5
const SOURCES = ['purchase', 'gift', 'referral', 'admin']

export default function MembersAdmin() {
  const [d, setD] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<'dash' | 'board' | 'grant' | 'growth'>('dash')
  const load = () => fetch('/api/admin/members').then(r => r.ok ? r.json() : Promise.reject()).then(setD).catch(() => setErr('Could not load members (admin sign-in needed).'))
  useEffect(() => { load() }, [])
  if (err) return <p role="alert" style={{ color: '#C62828' }}>{err}</p>
  if (!d) return <p style={{ color: C.muted, display: 'flex', gap: 8 }}><Loader2 size={16} className="animate-spin" /> Loading members…</p>
  const tabBtn = (k: typeof tab, label: string) => <button type="button" onClick={() => setTab(k)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: tab === k ? C.crimson : 'transparent', color: tab === k ? 'white' : C.ink, fontWeight: 600, cursor: 'pointer' }}>{label}</button>
  return (
    <div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, display: 'flex', gap: 8, alignItems: 'center' }}><Crown size={20} color="#B7791F" /> Members</h2>
        <Pill tone={d.payments === 'razorpay' ? 'green' : 'amber'}>{d.payments === 'razorpay' ? 'Payments live' : 'Payments in test mode'}</Pill>
        <Pill tone={d.gating ? 'green' : 'muted'}>{d.gating ? 'Member limits on' : 'Member limits off (everyone gets all features)'}</Pill>
      </div>
      <div style={{ display: 'flex', gap: 4, background: C.bg2, padding: 4, borderRadius: 10, width: 'fit-content', marginBottom: 16, flexWrap: 'wrap' }}>
        {tabBtn('dash', 'Dashboard')}{tabBtn('board', 'Renewals board')}{tabBtn('grant', 'Grant membership')}{tabBtn('growth', 'Referrals & challenges')}
      </div>
      {tab === 'dash' && <Dashboard d={d} />}
      {tab === 'board' && <Board d={d} reload={load} />}
      {tab === 'grant' && <Grant reload={load} />}
      {tab === 'growth' && <Growth d={d} />}
    </div>
  )
}

function Dashboard({ d }: { d: Data }) {
  const [period, setPeriod] = useState(365)
  const [source, setSource] = useState<string | null>(null)
  const [state, setState] = useState<string | null>(null)
  const now = Date.now(), since = period ? now - period * DAY : 0
  const firstSource = (m: Member) => m.periods[0]?.source || 'purchase'
  const mem = d.members.filter(m => (!source || firstSource(m) === source) && (!state || m.state === state))
  const ord = d.orders.filter(o => +new Date(o.paid_at) >= since && (!state || o.state === state) && (!source || (source === 'gift' ? o.gift : source === 'purchase' ? !o.gift : false)))
  const active = mem.filter(m => +new Date(m.expires_at) > now)
  const newIn = mem.filter(m => +new Date(m.since) >= since)
  const due = active.filter(m => +new Date(m.expires_at) - now < RENEW_WINDOW_DAYS * DAY)
  const revenue = ord.filter(o => o.method === 'razorpay').reduce((a, o) => a + o.total_paise, 0)
  const byMonth = (rows: { d: string; v: number }[]) => { const m = new Map<string, number>(); rows.forEach(r => m.set(month(r.d), (m.get(month(r.d)) || 0) + r.v)); return Array.from(m.entries()).sort().map(([x, y]) => ({ x, y })) }
  const srcParts = SOURCES.map(s => ({ key: s, label: s[0].toUpperCase() + s.slice(1), value: d.members.filter(m => firstSource(m) === s && (!state || m.state === state)).length })).filter(p => p.value)
  const stateRows = Array.from(mem.reduce((m, x) => m.set(x.state || 'Unknown', (m.get(x.state || 'Unknown') || 0) + 1), new Map<string, number>())).map(([k, v]) => ({ key: k, label: k, value: v })).sort((a, b) => b.value - a.value).slice(0, 10)
  const card = { background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 }
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', ...card }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.muted2 }}>Period</span>
        {[[30, '30 days'], [90, '90 days'], [365, '12 months'], [0, 'All time']].map(([v, l]) => <button key={v} type="button" onClick={() => setPeriod(v as number)} style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${C.border}`, background: period === v ? C.crimson : 'white', color: period === v ? 'white' : C.ink, fontWeight: 600, cursor: 'pointer' }}>{l}</button>)}
        {(source || state) && <button type="button" onClick={() => { setSource(null); setState(null) }} style={{ marginLeft: 'auto', border: 'none', background: 'none', color: C.crimson, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', gap: 4, alignItems: 'center' }}><X size={14} /> Clear filters: {[source, state].filter(Boolean).join(', ')}</button>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <Kpi label="Active members" value={String(active.length)} sub={`${mem.length} ever`} />
        <Kpi label="New in period" value={String(newIn.length)} color={C.saffron} />
        <Kpi label="Revenue in period" value={rs(revenue)} sub="paid online, after points" color={C.green} />
        <Kpi label="Renewals due" value={String(due.length)} sub={`next ${RENEW_WINDOW_DAYS} days`} color={C.purple} />
        <Kpi label="Gifts in period" value={String(ord.filter(o => o.gift).length)} color={C.blue} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 12 }}>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>New members per month</h3><Line label="New members" data={byMonth(newIn.map(m => ({ d: m.since, v: 1 })))} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Revenue per month (₹)</h3><Line label="Revenue" color={C.green} data={byMonth(ord.filter(o => o.method === 'razorpay').map(o => ({ d: o.paid_at, v: Math.round(o.total_paise / 100) })))} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>How members joined · click to filter</h3><Donut parts={srcParts} active={source} onPick={k => setSource(source === k ? null : k)} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Members by state · click to filter</h3><Bars rows={stateRows} active={state} onPick={k => setState(state === k ? null : k)} /></div>
      </div>
    </div>
  )
}

function Board({ d, reload }: { d: Data; reload: () => void }) {
  const now = Date.now()
  const cards = d.members.filter(m => +new Date(m.expires_at) - now < RENEW_WINDOW_DAYS * DAY || m.follow_up !== 'due').filter(m => !(m.follow_up === 'renewed' && now - +new Date(m.updatedAt) > 60 * DAY))
  const [local, setLocal] = useState<Record<string, FollowUp>>({})
  const [drag, setDrag] = useState<string | null>(null)
  const [over, setOver] = useState<FollowUp | null>(null)
  const [ask, setAsk] = useState<{ m: Member; to: FollowUp } | null>(null)
  const [note, setNote] = useState('')
  const [err, setErr] = useState('')
  const stage = (m: Member) => local[m._id] || m.follow_up
  async function move(m: Member, to: FollowUp, follow_note?: string) {
    if (to === 'lapsed' && !follow_note) { setAsk({ m, to }); setNote(''); setErr(''); return }
    const prev = stage(m); setLocal(x => ({ ...x, [m._id]: to }))
    const r = await fetch('/api/admin/members', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: m._id, follow_up: to, follow_note }) })
    if (!r.ok) { setLocal(x => ({ ...x, [m._id]: prev })); alert((await r.json().catch(() => ({}))).error || 'Could not move'); return }
    setAsk(null); reload()
  }
  const days = (m: Member) => Math.round((+new Date(m.expires_at) - now) / DAY)
  return (
    <div>
      <p style={{ fontSize: 13.5, color: C.muted, marginBottom: 10 }}>Members whose year ends in the next {RENEW_WINDOW_DAYS} days, or who are being followed up. Drag a card to another column to change its stage. Moving a card to Lapsed asks for a reason.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(220px, 1fr))', gap: 10, overflowX: 'auto' }}>
        {FOLLOW_UP_STAGES.map(col => (
          <div key={col} onDragOver={e => { e.preventDefault(); setOver(col) }} onDragLeave={() => setOver(null)}
            onDrop={e => { e.preventDefault(); setOver(null); const m = cards.find(x => x._id === drag); setDrag(null); if (m && stage(m) !== col) move(m, col) }}
            style={{ background: over === col ? '#FFF5E6' : C.bg2, borderRadius: 12, padding: 10, minHeight: 260, border: `1.5px dashed ${over === col ? C.saffron : 'transparent'}` }}>
            <div style={{ fontWeight: 700, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>{FOLLOW_UP_LABEL[col]} <span style={{ color: C.muted2 }}>{cards.filter(m => stage(m) === col).length}</span></div>
            {cards.filter(m => stage(m) === col).map(m => (
              <div key={m._id} draggable onDragStart={() => setDrag(m._id)} onDragEnd={() => { setDrag(null); setOver(null) }}
                style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 10, padding: 10, marginBottom: 8, cursor: 'grab', fontSize: 13.5 }}>
                <div style={{ fontWeight: 700 }}>{m.name || m.email}</div>
                <div style={{ color: C.muted, overflowWrap: 'anywhere' }}>{m.email}{m.phone ? ` · ${m.phone}` : ''}</div>
                <div style={{ marginTop: 4, color: days(m) < 0 ? '#C62828' : C.muted }}>{days(m) < 0 ? `Ended ${-days(m)} days ago` : `Ends in ${days(m)} days`} · {m.city || '—'}</div>
                {m.follow_note && <div style={{ marginTop: 4, fontStyle: 'italic', color: C.muted }}>“{m.follow_note}”</div>}
              </div>
            ))}
          </div>
        ))}
      </div>
      {ask && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: '#0006', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'white', borderRadius: 14, padding: 20, width: 'min(440px, 92vw)' }}>
            <h3 style={{ fontWeight: 700, fontSize: 18 }}>Mark {ask.m.name || ask.m.email} as lapsed</h3>
            <Field label="Why did they not renew?" required error={err}><textarea value={note} onChange={e => setNote(e.target.value)} rows={3} style={inputStyle(!!err)} /></Field>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
              <button type="button" className="btn btn-ghost" onClick={() => setAsk(null)}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={() => { if (note.trim().length < 3) { setErr('Add a short reason'); return } move(ask.m, ask.to, note.trim()) }}>Mark lapsed</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Grant({ reload }: { reload: () => void }) {
  const [f, setF] = useState({ email: '', days: '365', custom: '', reason: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const days = f.days === 'custom' ? Number(f.custom) : Number(f.days)
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg('')
    const er: Record<string, string> = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = 'Enter a valid email address'
    if (!(days >= 7 && days <= 730)) er.days = 'Choose between 7 and 730 days'
    if (f.reason.trim().length < 5) er.reason = 'Say why (at least 5 characters)'
    setErrors(er); if (Object.keys(er).length) return
    setBusy(true)
    const r = await fetch('/api/admin/members', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: f.email.trim(), days, reason: f.reason.trim() }) })
    const j = await r.json().catch(() => ({})); setBusy(false)
    if (!r.ok) { setErrors(j.errors || {}); setMsg(j.error || 'Could not grant'); return }
    setMsg(`Done: ${f.email.trim()} is a member until ${new Date(j.member.expires_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}.`); setF({ email: '', days: '365', custom: '', reason: '' }); reload()
  }
  return (
    <form onSubmit={submit} noValidate style={{ maxWidth: 560, display: 'grid', gap: 12, background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 18 }}>
      <p style={{ fontSize: 14, color: C.muted }}>Give membership without payment, for example to a temple partner, a volunteer or to put right a complaint. It adds to any membership they already have, and works even before they sign up.</p>
      <Field label="Email address" required error={errors.email}><input type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} style={inputStyle(!!errors.email)} /></Field>
      <Field label="How long" required error={errors.days}>
        <div style={{ display: 'flex', gap: 8 }}>
          <select value={f.days} onChange={e => setF({ ...f, days: e.target.value })} style={inputStyle(!!errors.days)}>
            <option value="30">1 month</option><option value="90">3 months</option><option value="180">6 months</option><option value="365">1 year</option><option value="custom">Other (days)</option>
          </select>
          {f.days === 'custom' && <input inputMode="numeric" placeholder="Days" value={f.custom} onChange={e => setF({ ...f, custom: e.target.value.replace(/\D/g, '') })} style={inputStyle(!!errors.days)} />}
        </div>
      </Field>
      <Field label="Reason" required error={errors.reason} hint="Kept on the member's record"><input value={f.reason} onChange={e => setF({ ...f, reason: e.target.value })} style={inputStyle(!!errors.reason)} /></Field>
      {msg && <p role="status" style={{ fontSize: 14, color: msg.startsWith('Done') ? '#166534' : '#C62828' }}>{msg}</p>}
      <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Grant membership'}</button>
    </form>
  )
}

function Growth({ d }: { d: Data }) {
  const byReferrer = useMemo(() => Array.from(d.referrals.reduce((m, r) => m.set(r.referrer_email, (m.get(r.referrer_email) || 0) + 1), new Map<string, number>())).map(([k, v]) => ({ label: k, value: v })).sort((a, b) => b.value - a.value).slice(0, 10), [d])
  const card = { background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 }
  const conv = d.referrals.length ? Math.round(100 * d.referrals.filter(r => r.member_reward).length / d.referrals.length) : 0
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <Kpi label="Friends joined by invite" value={String(d.referrals.length)} />
        <Kpi label="Of them became members" value={`${conv}%`} color={C.green} />
        <Kpi label="Challenge entries" value={String(d.challenges.reduce((a, c) => a + c.joined, 0))} color={C.saffron} />
        <Kpi label="Challenges completed" value={String(d.challenges.reduce((a, c) => a + c.completed, 0))} color={C.purple} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 12 }}>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Top inviters</h3><Bars rows={byReferrer} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Challenges: joined and completed</h3>
          <table style={{ width: '100%', fontSize: 13.5, borderCollapse: 'collapse' }}>
            <thead><tr><th style={{ textAlign: 'left' }}>Challenge</th><th>Dates</th><th>Joined</th><th>Done</th></tr></thead>
            <tbody>{CHALLENGES.map(c => { const s = d.challenges.find(x => x._id === c.slug); return <tr key={c.slug} style={{ borderTop: `1px solid ${C.border}` }}><td style={{ padding: '6px 0' }}>{c.title}</td><td style={{ textAlign: 'center' }}>{c.start.slice(5)}–{c.end.slice(5)}</td><td style={{ textAlign: 'center' }}>{s?.joined || 0}</td><td style={{ textAlign: 'center' }}>{s?.completed || 0}</td></tr> })}</tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
