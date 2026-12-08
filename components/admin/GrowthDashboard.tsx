'use client'
import { useEffect, useState } from 'react'
import { Loader2, X } from 'lucide-react'

const C = { crimson: '#8B1A1A', saffron: '#C0570A', gold: '#D4A017', green: '#166534', blue: '#1D4E89', ink: '#1A0A00', muted: '#6B5B4E', muted2: '#A89B8C', border: '#E8E0D4', bg2: '#F8F4EE' }
const fmt = (n: number) => (n || 0).toLocaleString('en-IN')
const card: React.CSSProperties = { background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 18 }
const h3: React.CSSProperties = { fontSize: 13, fontWeight: 700, color: C.ink, margin: '0 0 12px' }

interface G {
  filters: { days: number; device: string; feature: string; features: string[] }
  kpis: Record<string, number>
  series: { day: string; active: number; views: number; signups: number }[]
  features: { name: string; users: number; views: number; secs: number }[]
  devices: { name: string; views: number }[]
  top: { temples: { name: string; views: number }[]; recipes: { name: string; views: number }[]; festivals: { name: string; views: number }[] }
  cohorts: { week: string; size: number; retention: (number | null)[] }[]
  karma: { name: string; n: number }[]
}

function Area({ data, k, color }: { data: G['series']; k: 'active' | 'views' | 'signups'; color: string }) {
  const W = 760, H = 200, P = 28
  const max = Math.max(1, ...data.map(d => d[k]))
  const x = (i: number) => P + (i * (W - P * 2)) / Math.max(1, data.length - 1)
  const y = (v: number) => H - P - (v / max) * (H - P * 2)
  const line = data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d[k]).toFixed(1)}`).join(' ')
  const ticks = [0, Math.round(max / 2), max]
  const every = Math.ceil(data.length / 8)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto' }} role="img" aria-label={`Daily ${k}`}>
      {ticks.map(t => <g key={t}><line x1={P} x2={W - P} y1={y(t)} y2={y(t)} stroke="#00000010" /><text x={P - 6} y={y(t) + 4} fontSize="10" textAnchor="end" fill={C.muted2}>{t}</text></g>)}
      <path d={`${line} L${x(data.length - 1)},${H - P} L${x(0)},${H - P}Z`} fill={color} opacity=".12" />
      <path d={line} fill="none" stroke={color} strokeWidth="2.2" />
      {data.map((d, i) => <circle key={d.day} cx={x(i)} cy={y(d[k])} r="2.5" fill={color}><title>{`${d.day}: ${d[k]}`}</title></circle>)}
      {data.map((d, i) => i % every === 0 && <text key={'t' + d.day} x={x(i)} y={H - 8} fontSize="10" textAnchor="middle" fill={C.muted2}>{d.day.slice(5)}</text>)}
    </svg>
  )
}

function Donut({ parts }: { parts: { name: string; views: number }[] }) {
  const total = parts.reduce((s, p) => s + p.views, 0) || 1
  const colors = [C.crimson, C.saffron, C.gold, C.blue]
  let a0 = -Math.PI / 2
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="Views by device">
        {parts.map((p, i) => {
          const a1 = a0 + (p.views / total) * Math.PI * 2
          const large = a1 - a0 > Math.PI ? 1 : 0
          const pt = (a: number, r: number) => `${60 + r * Math.cos(a)},${60 + r * Math.sin(a)}`
          const d = parts.length === 1 ? 'M60,8 A52,52 0 1 1 59.9,8 L59.9,32 A28,28 0 1 0 60,32Z' : `M${pt(a0, 52)} A52,52 0 ${large} 1 ${pt(a1, 52)} L${pt(a1, 28)} A28,28 0 ${large} 0 ${pt(a0, 28)}Z`
          const el = <path key={p.name} d={d} fill={colors[i % 4]} />
          a0 = a1
          return el
        })}
      </svg>
      <div style={{ fontSize: 13 }}>
        {parts.map((p, i) => <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: colors[i % 4] }} />{p.name}: <strong>{Math.round((p.views / total) * 100)}%</strong></div>)}
      </div>
    </div>
  )
}

function Bars({ rows, value, label, active, onPick, color = C.crimson }: { rows: any[]; value: string; label: string; active?: string; onPick?: (n: string) => void; color?: string }) {
  const max = Math.max(1, ...rows.map(r => r[value]))
  if (!rows.length) return <p style={{ fontSize: 13, color: C.muted2 }}>No data yet for this period.</p>
  return (
    <div>
      {rows.map(r => (
        <button key={r[label]} onClick={() => onPick?.(r[label])} disabled={!onPick}
          style={{ display: 'grid', gridTemplateColumns: '140px 1fr 48px', alignItems: 'center', gap: 8, width: '100%', background: 'none', border: 'none', padding: '4px 0', cursor: onPick ? 'pointer' : 'default', textAlign: 'left', opacity: active && active !== 'all' && active !== r[label] ? 0.4 : 1 }}>
          <span style={{ fontSize: 12.5, color: C.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r[label]}</span>
          <span style={{ height: 12, borderRadius: 4, background: C.bg2 }}><span style={{ display: 'block', height: '100%', width: `${(r[value] / max) * 100}%`, borderRadius: 4, background: color }} /></span>
          <span style={{ fontSize: 12.5, fontWeight: 700, textAlign: 'right' }}>{fmt(r[value])}</span>
        </button>
      ))}
    </div>
  )
}

export default function GrowthDashboard() {
  const [days, setDays] = useState(30)
  const [device, setDevice] = useState('all')
  const [feature, setFeature] = useState('all')
  const [metric, setMetric] = useState<'active' | 'views' | 'signups'>('active')
  const [g, setG] = useState<G | null>(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    setLoading(true); setErr('')
    fetch(`/api/admin/growth?days=${days}&device=${device}&feature=${encodeURIComponent(feature)}`)
      .then(async r => { const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Failed'); setG(j) })
      .catch(e => setErr(e.message)).finally(() => setLoading(false))
  }, [days, device, feature])

  const k = g?.kpis
  const seg = (on: boolean): React.CSSProperties => ({ padding: '6px 12px', borderRadius: 8, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', border: `1px solid ${on ? C.crimson : C.border}`, background: on ? C.crimson : 'white', color: on ? 'white' : C.muted })
  const kpi = (label: string, value: string, sub?: string, color = C.crimson) => (
    <div style={{ ...card, padding: 14 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: C.muted2, textTransform: 'uppercase', letterSpacing: '.05em' }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color, marginTop: 2 }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>{sub}</div>}
    </div>
  )

  return (
    <div>
      <div style={{ ...card, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><span style={{ fontSize: 12, color: C.muted2, fontWeight: 700 }}>PERIOD</span>{[7, 30, 90].map(d => <button key={d} style={seg(days === d)} onClick={() => setDays(d)}>{d} days</button>)}</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><span style={{ fontSize: 12, color: C.muted2, fontWeight: 700 }}>DEVICE</span>{['all', 'mobile', 'desktop'].map(d => <button key={d} style={seg(device === d)} onClick={() => setDevice(d)}>{d === 'all' ? 'All' : d[0].toUpperCase() + d.slice(1)}</button>)}</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: C.muted2, fontWeight: 700 }}>FEATURE</span>
          <select value={feature} onChange={e => setFeature(e.target.value)} style={{ padding: '6px 10px', borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 12.5 }}>
            <option value="all">All features</option>
            {g?.filters.features.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
          {feature !== 'all' && <button onClick={() => setFeature('all')} style={{ ...seg(false), display: 'inline-flex', alignItems: 'center', gap: 4 }}><X size={12} /> Clear</button>}
        </div>
        {loading && <Loader2 size={16} style={{ animation: 'spin 1s linear infinite', color: C.muted2 }} />}
      </div>

      {err && <div style={{ ...card, color: C.crimson, marginBottom: 16 }}>{err}</div>}

      {g && k && (<>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 16 }}>
          {kpi('Daily active', fmt(k.dau), 'signed-in people, last 24 h')}
          {kpi('Weekly active', fmt(k.wau), 'last 7 days', C.saffron)}
          {kpi('Monthly active', fmt(k.mau), 'last 30 days', C.blue)}
          {kpi('Stickiness', `${k.stickiness}%`, 'daily ÷ monthly active', C.green)}
          {kpi('New sign-ups', fmt(k.newUsers), `${fmt(k.totalUsers)} total`)}
          {kpi('Page views', fmt(k.views), `avg ${k.avgSec}s per page${feature !== 'all' ? ' · ' + feature : ''}`, C.saffron)}
          {kpi('WhatsApp subscribers', fmt(k.whatsapp), 'active', C.green)}
          {kpi('Karma earned', fmt(k.karmaPoints), `${fmt(k.karmaPeople)} people earning`, C.gold)}
        </div>

        <div style={{ ...card, marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
            <h3 style={h3}>Daily trend{feature !== 'all' ? ` · ${feature}` : ''}{device !== 'all' ? ` · ${device}` : ''}</h3>
            <div style={{ display: 'flex', gap: 6 }}>{([['active', 'Active people'], ['views', 'Page views'], ['signups', 'Sign-ups']] as const).map(([m, l]) => <button key={m} style={seg(metric === m)} onClick={() => setMetric(m)}>{l}</button>)}</div>
          </div>
          <Area data={g.series} k={metric} color={metric === 'signups' ? C.green : metric === 'views' ? C.saffron : C.crimson} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 16, marginBottom: 16 }}>
          <div style={card}>
            <h3 style={h3}>Feature usage (people) · click a bar to filter</h3>
            <Bars rows={g.features} value="users" label="name" active={feature} onPick={n => setFeature(feature === n ? 'all' : n)} />
          </div>
          <div style={card}>
            <h3 style={h3}>Weekly retention · % of each week’s sign-ups who came back</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', fontSize: 12.5, width: '100%' }}>
                <thead><tr style={{ color: C.muted2, textAlign: 'left' }}><th style={{ padding: 6 }}>Sign-up week</th><th style={{ padding: 6 }}>People</th>{[1, 2, 3, 4].map(w => <th key={w} style={{ padding: 6 }}>Week {w}</th>)}</tr></thead>
                <tbody>
                  {g.cohorts.map(c => (
                    <tr key={c.week}>
                      <td style={{ padding: 6 }}>{c.week}</td><td style={{ padding: 6, fontWeight: 700 }}>{c.size}</td>
                      {c.retention.map((r, i) => <td key={i} style={{ padding: 6, textAlign: 'center', borderRadius: 4, background: r == null ? 'transparent' : `rgba(139,26,26,${0.08 + (r / 100) * 0.8})`, color: r != null && r > 50 ? 'white' : C.ink }}>{r == null ? '' : `${r}%`}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              {g.cohorts.length === 0 && <p style={{ fontSize: 13, color: C.muted2 }}>Retention appears after the first full week of data.</p>}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 16 }}>
          <div style={card}><h3 style={h3}>Most viewed temples</h3><Bars rows={g.top.temples} value="views" label="name" color={C.saffron} /></div>
          <div style={card}><h3 style={h3}>Most viewed recipes</h3><Bars rows={g.top.recipes} value="views" label="name" color={C.gold} /></div>
          <div style={card}><h3 style={h3}>Most viewed festivals</h3><Bars rows={g.top.festivals} value="views" label="name" color={C.blue} /></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          <div style={card}><h3 style={h3}>Views by device</h3><Donut parts={g.devices} /></div>
          <div style={card}><h3 style={h3}>What people earn karma for</h3><Bars rows={g.karma} value="n" label="name" color={C.green} /></div>
        </div>
        <p style={{ fontSize: 12, color: C.muted2, marginTop: 12 }}>Counts signed-in people only. Page views are recorded when someone leaves a page after at least 2 seconds.</p>
      </>)}
    </div>
  )
}
