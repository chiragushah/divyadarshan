import Link from 'next/link'
import { CalendarClock } from 'lucide-react'
import { computePanchang, fmtTime, fmtEnd, tithiLabel } from '@/lib/panchang/engine'
import { buildPlan, bestSlots } from '@/lib/panchang/plan'
import { resolveCity, timeFor, tMasa } from './panchangUi'
import { getT, getLang } from '@/lib/i18n/server'
import { fmtDate } from '@/lib/i18n'

// "Panchang for this date" box for a festival page. Server-rendered; defaults to Mumbai.
export default function FestivalPanchang({ y, m, d, accent, approx }: { y: number; m: number; d: number; accent: string; approx?: boolean }) {
  const t = getT()
  const lang = getLang()
  const tm = timeFor(lang)
  let p
  try { p = computePanchang(y, m, d, resolveCity('Mumbai')) } catch { return null }
  const best = bestSlots(buildPlan(p), 2, p)
  const tl = tithiLabel(p.tithiAtSunrise)
  const long = fmtDate(new Date(Date.UTC(y, m - 1, d)), lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const cell = (label: string, value: string) => (
    <div style={{ background: 'white', border: '1.5px solid var(--ivory3)', borderRadius: 12, padding: '10px 14px', minWidth: 150, flex: '1 1 150px' }}>
      <div style={{ fontSize: 12, color: 'var(--muted2)' }}>{label}</div>
      <div style={{ fontSize: 14.5, fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>{value}</div>
    </div>
  )
  return (
    <div className="card card-p" style={{ marginBottom: 28, borderLeft: `4px solid ${accent}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <CalendarClock size={18} style={{ color: accent }} />
        <h2 className="font-serif" style={{ fontSize: 18, fontWeight: 600 }}>{t('Panchang for {date}', { date: long })}</h2>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {cell(t('Tithi at sunrise'), t('{x}, until {e}', { x: `${t(tl.paksha)} ${t(tl.name)}`, e: tm(fmtEnd(p.tithis[0].end, p.dateKey)) }))}
        {cell(t('Nakshatra'), t('{x}, until {e}', { x: t(p.nakshatras[0].name), e: tm(fmtEnd(p.nakshatras[0].end, p.dateKey)) }))}
        {cell(t('Lunar month'), t('{m} (amanta)', { m: tMasa(t, p.lunar.masaAmanta) }))}
        {cell(t('Sunrise / Sunset'), `${tm(fmtTime(p.sunrise))} / ${tm(fmtTime(p.sunset))}`)}
        {cell(t('Abhijit Muhurat'), t('{a} to {b}', { a: tm(fmtTime(p.abhijit.start)), b: tm(fmtTime(p.abhijit.end)) }) + (p.varaIndex === 3 ? ' ' + t('(not counted on Wednesday in many traditions)') : ''))}
        {cell(t('Rahu Kaal'), t('{a} to {b}', { a: tm(fmtTime(p.rahuKaal.start)), b: tm(fmtTime(p.rahuKaal.end)) }))}
      </div>
      {best.length > 0 && (
        <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 12, lineHeight: 1.6 }}>
          {t('Good slots for puja that day: {list}.', { list: best.map(b => t('{a} to {b}', { a: tm(fmtTime(b.start)), b: tm(fmtEnd(b.end, p!.dateKey)) })).join(t(' and ')) })}
        </p>
      )}
      <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 8, lineHeight: 1.6 }}>
        {t('Times are for Mumbai.')} {approx ? t('This festival date is approximate, so check the tithi against your local panchang.') + ' ' : ''}
        <Link href={`/panchang?date=${p.dateKey}`} style={{ color: accent, fontWeight: 600 }}>{t('See the full day with your city and the hour-by-hour guide')}</Link>
      </p>
    </div>
  )
}
