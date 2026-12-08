'use client'
// Light SVG charts for the seller and admin dashboards (no chart library).
import { C, PALETTE } from './ui'

export function Line({ data, color = C.crimson, label, fmt = (n: number) => String(n) }: { data: { x: string; y: number }[]; color?: string; label: string; fmt?: (n: number) => string }) {
  const W = 760, H = 210, P = 34
  if (!data.length) return <p style={{ fontSize: 13, color: C.muted2 }}>—</p>
  const max = Math.max(1, ...data.map(d => d.y))
  const x = (i: number) => P + (i * (W - P * 2)) / Math.max(1, data.length - 1)
  const y = (v: number) => H - P - (v / max) * (H - P * 2)
  const path = data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.y).toFixed(1)}`).join(' ')
  const every = Math.ceil(data.length / 8)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto' }} role="img" aria-label={label}>
      {[0, max / 2, max].map(v => <g key={v}><line x1={P} x2={W - P} y1={y(v)} y2={y(v)} stroke="#00000010" /><text x={P - 6} y={y(v) + 4} fontSize="10" textAnchor="end" fill={C.muted2}>{fmt(Math.round(v))}</text></g>)}
      <path d={`${path} L${x(data.length - 1)},${H - P} L${x(0)},${H - P}Z`} fill={color} opacity=".12" />
      <path d={path} fill="none" stroke={color} strokeWidth="2.2" />
      {data.map((d, i) => <circle key={i} cx={x(i)} cy={y(d.y)} r="2.6" fill={color}><title>{`${d.x}: ${fmt(d.y)}`}</title></circle>)}
      {data.map((d, i) => i % every === 0 && <text key={'l' + i} x={x(i)} y={H - 10} fontSize="10" textAnchor="middle" fill={C.muted2}>{d.x}</text>)}
    </svg>
  )
}

export function Bars({ rows, active, onPick, fmt = (n: number) => String(n), color = C.crimson }: { rows: { label: string; value: number; key?: string }[]; active?: string | null; onPick?: (k: string) => void; fmt?: (n: number) => string; color?: string }) {
  const max = Math.max(1, ...rows.map(r => r.value))
  if (!rows.length) return <p style={{ fontSize: 13, color: C.muted2 }}>—</p>
  return (
    <div>
      {rows.map(r => {
        const k = r.key ?? r.label
        return (
          <button key={k} type="button" onClick={() => onPick?.(k)} disabled={!onPick} aria-pressed={active === k}
            style={{ display: 'grid', gridTemplateColumns: 'minmax(90px, 150px) 1fr 70px', alignItems: 'center', gap: 8, width: '100%', background: 'none', border: 'none', padding: '4px 0', cursor: onPick ? 'pointer' : 'default', textAlign: 'left', opacity: active && active !== k ? 0.35 : 1 }}>
            <span style={{ fontSize: 12.5, color: C.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.label}</span>
            <span style={{ height: 12, borderRadius: 4, background: C.bg2 }}><span style={{ display: 'block', height: '100%', width: `${(r.value / max) * 100}%`, borderRadius: 4, background: color }} /></span>
            <span style={{ fontSize: 12.5, fontWeight: 700, textAlign: 'right' }}>{fmt(r.value)}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Donut({ parts, active, onPick, fmt = (n: number) => String(n) }: { parts: { label: string; value: number; key?: string }[]; active?: string | null; onPick?: (k: string) => void; fmt?: (n: number) => string }) {
  const total = parts.reduce((s, p) => s + p.value, 0)
  if (!total) return <p style={{ fontSize: 13, color: C.muted2 }}>—</p>
  let a0 = -Math.PI / 2
  const pt = (a: number, r: number) => `${70 + r * Math.cos(a)},${70 + r * Math.sin(a)}`
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
      <svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="Share">
        {parts.filter(p => p.value > 0).map((p, i) => {
          const a1 = a0 + (p.value / total) * Math.PI * 2
          const large = a1 - a0 > Math.PI ? 1 : 0
          const d = p.value === total ? 'M70,8 A62,62 0 1 1 69.9,8 L69.9,36 A34,34 0 1 0 70,36Z' : `M${pt(a0, 62)} A62,62 0 ${large} 1 ${pt(a1, 62)} L${pt(a1, 34)} A34,34 0 ${large} 0 ${pt(a0, 34)}Z`
          const k = p.key ?? p.label
          const el = <path key={k} d={d} fill={PALETTE[i % PALETTE.length]} opacity={active && active !== k ? 0.3 : 1} style={{ cursor: onPick ? 'pointer' : 'default' }} onClick={() => onPick?.(k)}><title>{`${p.label}: ${fmt(p.value)}`}</title></path>
          a0 = a1
          return el
        })}
      </svg>
      <div style={{ fontSize: 12.5, display: 'grid', gap: 4 }}>
        {parts.filter(p => p.value > 0).map((p, i) => (
          <button key={p.key ?? p.label} type="button" onClick={() => onPick?.(p.key ?? p.label)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', padding: 0, cursor: onPick ? 'pointer' : 'default', textAlign: 'left', color: C.ink }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: PALETTE[i % PALETTE.length] }} />{p.label}: <strong>{Math.round((p.value / total) * 100)}%</strong>
          </button>
        ))}
      </div>
    </div>
  )
}

export function Kpi({ label, value, sub, color = C.crimson }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <div style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 14 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.muted2 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 800, color, marginTop: 2 }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>{sub}</div>}
    </div>
  )
}
