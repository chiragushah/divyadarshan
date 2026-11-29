import Link from 'next/link'
import { computePanchang, hinduToday, fmtTime, fmtEnd, tithiLabel } from '@/lib/panchang/engine'
import { resolveCity } from './panchangUi'

// Compact "today" card, server-rendered. Defaults to Mumbai; the full page lets people pick any city.
export default function TodayPanchangStrip({ city }: { city?: string }) {
  const loc = resolveCity(city)
  const t = hinduToday(loc)
  let p
  try { p = computePanchang(t.y, t.m, t.d, loc) } catch { return null }
  const tl = tithiLabel(p.tithiAtSunrise)
  return (
    <Link href={`/panchang?date=${p.dateKey}&city=${encodeURIComponent(loc.name)}`} className="card card-p" style={{ display: 'block', textDecoration: 'none', color: 'inherit', marginBottom: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px', alignItems: 'baseline' }}>
        <span className="font-serif" style={{ fontSize: 19, fontWeight: 600, color: 'var(--crimson)' }}>Today&rsquo;s panchang</span>
        <span style={{ fontSize: 14.5 }}>{p.vara} · {tl.paksha} {tl.name} (until {fmtEnd(p.tithis[0].end, p.dateKey)}) · {p.nakshatras[0].name}</span>
        <span style={{ fontSize: 14, color: 'var(--muted)' }}>Rahu Kaal {fmtTime(p.rahuKaal.start)} to {fmtTime(p.rahuKaal.end)} · Abhijit {fmtTime(p.abhijit.start)} to {fmtTime(p.abhijit.end)}</span>
        <span style={{ marginLeft: 'auto', fontSize: 13.5, color: 'var(--crimson)', fontWeight: 600 }}>Hour-by-hour guide</span>
      </div>
    </Link>
  )
}
