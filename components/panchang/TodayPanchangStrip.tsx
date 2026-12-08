import Link from 'next/link'
import { computePanchang, hinduToday, fmtTime, fmtEnd, tithiLabel } from '@/lib/panchang/engine'
import { resolveCity, timeFor } from './panchangUi'
import { preferredCity } from '@/lib/panchang/cityPref'
import { getT, getLang } from '@/lib/i18n/server'

// Compact "today" card, server-rendered. Uses the reader's last chosen city, else Mumbai; the full page lets people pick any city.
export default function TodayPanchangStrip({ city }: { city?: string }) {
  const t = getT()
  const tm = timeFor(getLang())
  const loc = resolveCity(preferredCity(city))
  const today = hinduToday(loc)
  let p
  try { p = computePanchang(today.y, today.m, today.d, loc) } catch { return null }
  const tl = tithiLabel(p.tithiAtSunrise)
  return (
    <Link href={`/panchang?date=${p.dateKey}&city=${encodeURIComponent(loc.name)}`} className="card card-p" style={{ display: 'block', textDecoration: 'none', color: 'inherit', marginBottom: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px', alignItems: 'baseline' }}>
        <span className="font-serif" style={{ fontSize: 19, fontWeight: 600, color: 'var(--crimson)' }}>{t('Today’s panchang')}</span>
        <span style={{ fontSize: 14.5 }}>{t(p.vara)} · {t(tl.paksha)} {t(tl.name)} ({t('until {e}', { e: tm(fmtEnd(p.tithis[0].end, p.dateKey)) })}) · {t(p.nakshatras[0].name)}</span>
        <span style={{ fontSize: 14, color: 'var(--muted)' }}>{t('Rahu Kaal {a} to {b} · Abhijit {c} to {d}', { a: tm(fmtTime(p.rahuKaal.start)), b: tm(fmtTime(p.rahuKaal.end)), c: tm(fmtTime(p.abhijit.start)), d: tm(fmtTime(p.abhijit.end)) })}</span>
        <span style={{ marginLeft: 'auto', fontSize: 13.5, color: 'var(--crimson)', fontWeight: 600 }}>{t('Hour-by-hour guide')}</span>
      </div>
    </Link>
  )
}
