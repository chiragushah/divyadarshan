import Link from 'next/link'
import { ArrowLeft, ArrowRight, CalendarDays, Sun, Moon } from 'lucide-react'
import { CITIES } from '@/lib/cityCoords'
import { preferredCity } from '@/lib/panchang/cityPref'
import { RememberCity, UseMyLocation } from '@/components/panchang/CityTools'
import { FESTIVALS } from '@/lib/data/festivals'
import { festivalDateInYear } from '@/lib/festivalDates'
import { computePanchang, parseDateKey, todayIST, hinduToday, fmtTime, fmtEnd, tithiLabel } from '@/lib/panchang/engine'
import { buildPlan, bestSlots, dayCautions, abhijitClear } from '@/lib/panchang/plan'
import { CHOG_GUIDE, TITHI_NATURE, TITHI_NATURE_GUIDE, TITHI_DEITY, VARA_FOCUS, yogaQuality, nakshatraGuide, SPECIAL_DAY_NOTE } from '@/lib/panchang/guidance'
import WhatsAppSubscribe from '@/components/panchang/WhatsAppSubscribe'
import KarmaPing from '@/components/karma/KarmaPing'
import PersonalPanchang from '@/components/panchang/PersonalPanchang'
import { moonRashiSpans } from '@/lib/panchang/personal'
import { NAKSHATRAS, RASHIS } from '@/lib/panchang/engine'
import SharePanel from '@/components/panchang/SharePanel'
import { buildDigest, buildHourly } from '@/lib/panchang/message'
import { resolveCity, addDays, key, first, QUALITY_COLOR, timeFor, tc, tList, tMasa, tCaution } from '@/components/panchang/panchangUi'
import { getT, getLang } from '@/lib/i18n/server'
import { fmtDate } from '@/lib/i18n'
import { festivalL } from '@/lib/i18n/content'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  const t = getT()
  return {
    title: t('Daily Panchang & Muhurat'),
    description: t('Tithi, nakshatra, yoga, karana, Rahu Kaal, Abhijit Muhurat, Choghadiya and an hour-by-hour guide of what to do when, for any date and city in India.'),
  }
}

type SP = { date?: string | string[]; city?: string | string[] }

function Pill({ q, children }: { q: string; children: React.ReactNode }) {
  const c = QUALITY_COLOR[q] ?? QUALITY_COLOR.neutral
  return <span style={{ display: 'inline-block', fontSize: 11.5, fontWeight: 600, padding: '2px 9px', borderRadius: 100, background: c.bg, color: c.fg, border: `1px solid ${c.bd}`, whiteSpace: 'nowrap' }}>{children}</span>
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 12, padding: '9px 0', borderBottom: '1px solid var(--border, #00000012)', fontSize: 14.5 }}>
      <div style={{ width: 118, flexShrink: 0, color: 'var(--muted2)', fontSize: 13 }}>{label}</div>
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  )
}

export default function PanchangPage({ searchParams }: { searchParams: SP }) {
  const t = getT()
  const lang = getLang()
  const tm = timeFor(lang)
  const ft = (s: string | null) => tm(fmtTime(s))
  const fe = (s: string) => tm(fmtEnd(s, dateKey))
  const rawDate = first(searchParams.date)
  const dateOk = parseDateKey(rawDate)
  const badDate = !!rawDate && !dateOk
  const loc = resolveCity(preferredCity(first(searchParams.city)))
  const { y, m, d } = dateOk ?? hinduToday(loc)
  const p = computePanchang(y, m, d, loc)
  const plan = buildPlan(p)
  const best = bestSlots(plan, 3, p)
  const cautionsToday = dayCautions(p)
  // Brahma Muhurta of this Hindu day: 96 to 48 minutes before the next sunrise (the same window the hourly rows use).
  const nextRise = new Date(p.nextSunrise).getTime()
  const brahma = { name: 'Brahma Muhurta', start: new Date(nextRise - 96 * 60e3).toISOString(), end: new Date(nextRise - 48 * 60e3).toISOString() }
  const abhClear = abhijitClear(p)
  const prev = addDays(y, m, d, -1)
  const next = addDays(y, m, d, 1)
  const qs = (k: string) => `/panchang?date=${k}&city=${encodeURIComponent(loc.name)}`
  const dateKey = p.dateKey

  const t0 = p.tithis[0]
  const t0num = p.tithiAtSunrise
  const nature = TITHI_NATURE[(t0num - 1) % 5]
  const natureGuide = t0num === 30 ? { quality: 'neutral' as const, text: 'Favourable for tarpan, charity and japa; not for new beginnings.' } : TITHI_NATURE_GUIDE[t0num === 15 ? 'Purna' : nature]
  const deity = t0num === 15 ? 'Chandra' : t0num === 30 ? 'the Pitrus (ancestors)' : TITHI_DEITY[(t0num - 1) % 15]
  const nak0 = p.nakshatras[0]
  const nakG = nakshatraGuide(nak0.name)
  const vara = VARA_FOCUS[p.vara]

  const festivals = FESTIVALS.filter(f => {
    const fd = festivalDateInYear(f, y)
    return fd && fd.getFullYear() === y && fd.getMonth() + 1 === m && fd.getDate() === d
  })

  const longDate = fmtDate(new Date(Date.UTC(y, m - 1, d)), lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const span = (s: { start: string; end: string }) => t('{a} to {b}', { a: fe(s.start), b: fe(s.end) })
  const city = t(loc.name)
  const tl0 = tithiLabel(t0num)
  const abhParts = t('Today Abhijit overlaps a kaal. The part clear of Rahu Kaal and Yamaganda is {time}.').split('{time}')

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, #8B1A1A 0%, #C0570A 100%)', color: 'white', padding: '36px 24px 44px' }}>
        <div className="max-w-5xl mx-auto">
          <Link href="/festivals" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 13, marginBottom: 14 }}>
            <ArrowLeft size={15} /> {t('Festivals')}
          </Link>
          <h1 className="font-serif" style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 600, lineHeight: 1.1, marginBottom: 10, color: 'white' }}>
            {t('Panchang for {date}', { date: longDate })}
          </h1>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.93)', maxWidth: 680 }}>
            {t('{p} paksha {tithi}', { p: t(p.paksha), tithi: t(tl0.name) })} · {t('{n} nakshatra', { n: t(nak0.name) })} · {p.lunar.adhik ? tMasa(t, p.lunar.masaAmanta) : t('{m} masa', { m: tMasa(t, p.lunar.masaAmanta) })} · {city}
          </p>
          {festivals.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              {festivals.map(f => (
                <Link key={f.slug} href={`/festivals/${f.slug}`} style={{ background: 'rgba(255,255,255,0.18)', color: 'white', textDecoration: 'none', padding: '4px 12px', borderRadius: 100, fontSize: 13.5, fontWeight: 600 }}>
                  {f.emoji} {festivalL(f, lang).name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Controls */}
        <form method="get" action="/panchang" className="card card-p" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 20 }}>
          <Link href={qs(key(prev.y, prev.m, prev.d))} aria-label={t('Previous day')} className="btn btn-ghost" style={{ padding: '6px 10px' }}><ArrowLeft size={16} /></Link>
          <input type="date" name="date" defaultValue={dateKey} min="1950-01-01" max="2100-12-31" style={{ padding: '7px 10px', border: '1px solid #00000025', borderRadius: 8, fontSize: 14 }} aria-label={t('Date')} />
          <select key={loc.name} name="city" defaultValue={loc.name} style={{ padding: '7px 10px', border: '1px solid #00000025', borderRadius: 8, fontSize: 14, maxWidth: 220 }} aria-label={t('City')}>
            {CITIES.map(c => <option key={c.name} value={c.name}>{t(c.name)}</option>)}
          </select>
          <button type="submit" className="btn btn-primary" style={{ padding: '7px 16px' }}>{t('Show')}</button>
          <Link href={qs(key(next.y, next.m, next.d))} aria-label={t('Next day')} className="btn btn-ghost" style={{ padding: '6px 10px' }}><ArrowRight size={16} /></Link>
          <Link href={`/panchang`} style={{ fontSize: 13.5, color: 'var(--crimson)', marginLeft: 4 }}>{t('Today')}</Link>
          <UseMyLocation base="/panchang" date={dateOk ? dateKey : undefined} />
          <Link href={`/panchang/calendar?month=${y}-${String(m).padStart(2, '0')}&city=${encodeURIComponent(loc.name)}`} style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: 'var(--crimson)', fontWeight: 600 }}>
            <CalendarDays size={15} /> {t('Month view')}
          </Link>
          <p style={{ flexBasis: '100%', fontSize: 13, color: 'var(--muted2)', margin: 0 }}>{t('All times are for {city}. Sunrise, and every time worked out from it, changes from city to city, by about 4 minutes for each degree east or west. When comparing with another panchang, choose the same city.', { city })}</p>
          <RememberCity city={loc.name} />
        </form>

        {badDate && (
          <div className="card card-p" style={{ marginBottom: 20, borderLeft: '4px solid #C0570A', fontSize: 14.5 }}>
            {t('We could not read that date, so this is today’s panchang. Pick a date between 1950 and 2100.')}
          </div>
        )}

        {p.flags.length > 0 && (
          <div className="card card-p" style={{ marginBottom: 20, borderLeft: '4px solid var(--crimson)' }}>
            {p.flags.map(f => SPECIAL_DAY_NOTE[f] && (
              <p key={f} style={{ fontSize: 14.5, lineHeight: 1.65, margin: '2px 0' }}><strong>{t('{x}.', { x: t(f) })}</strong> {t(SPECIAL_DAY_NOTE[f]).replace(/^[^:]+:\s*/, '')}</p>
            ))}
          </div>
        )}

        <KarmaPing action="panchang_daily" />
        <PersonalPanchang
          dayLabel={longDate}
          nakNames={[...NAKSHATRAS]}
          rashiNames={[...RASHIS]}
          naks={p.nakshatras.map((s, i, a) => ({ index: s.index, name: s.name, endLabel: fe(s.end), last: i === a.length - 1 }))}
          rashis={moonRashiSpans(p.sunrise, p.nextSunrise).map((s, i, a) => ({ index: s.rashi, name: s.name, endLabel: fe(s.end), last: i === a.length - 1 }))}
        />
        <SharePanel
          digest={buildDigest(p, `https://divyadarshanam.org/panchang?date=${p.dateKey}&city=${encodeURIComponent(loc.name)}`)}
          hourly={buildHourly(p, `https://divyadarshanam.org/panchang?date=${p.dateKey}&city=${encodeURIComponent(loc.name)}`)}
          cardUrl={`/api/panchang/card?date=${p.dateKey}&city=${encodeURIComponent(loc.name)}`}
        />

        <WhatsAppSubscribe cities={CITIES.map(c => c.name)} defaultCity={loc.name} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 20, marginBottom: 20 }}>
          {/* Five limbs */}
          <section className="card card-p">
            <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 6 }}>{t('The five limbs (Panchang)')}</h2>
            <Row label={t('Vara')}>{t(p.vara)}</Row>
            <Row label={t('Tithi')}>
              {p.tithis.map(x => (
                <div key={x.end}>{x.extra ? t(x.extra) : ''} {t(x.name)} <span style={{ color: 'var(--muted2)' }}>{t('until {e}', { e: fe(x.end) })}</span></div>
              ))}
            </Row>
            <Row label={t('Nakshatra')}>
              {p.nakshatras.map(x => (
                <div key={x.end}>{t(x.name)} <span style={{ color: 'var(--muted2)' }}>{t('until {e}', { e: fe(x.end) })}</span></div>
              ))}
            </Row>
            <Row label={t('Yoga')}>
              {p.yogas.map(x => (
                <div key={x.end}>{tc(t, 'yoga', x.name)} <Pill q={yogaQuality(x.name)}>{t(yogaQuality(x.name) === 'good' ? 'Auspicious' : ['Vyatipata', 'Vaidhriti'].includes(x.name) ? 'Inauspicious' : 'Caution')}</Pill> <span style={{ color: 'var(--muted2)' }}>{t('until {e}', { e: fe(x.end) })}</span></div>
              ))}
            </Row>
            <Row label={t('Karana')}>
              {p.karanas.map(x => (
                <div key={x.end}>{t(x.name)} <span style={{ color: 'var(--muted2)' }}>{t('until {e}', { e: fe(x.end) })}</span>{x.name.startsWith('Vishti') && <> <Pill q="avoid">{t('Avoid new starts')}</Pill></>}</div>
              ))}
            </Row>
          </section>

          {/* Sun, Moon, calendar */}
          <section className="card card-p">
            <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 6 }}>{t('Sun, Moon and calendar')}</h2>
            <Row label={t('Sunrise')}>{ft(p.sunrise)}</Row>
            <Row label={t('Sunset')}>{ft(p.sunset)}</Row>
            <Row label={t('Moonrise')}>{ft(p.moonrise)}</Row>
            <Row label={t('Moonset')}>{ft(p.moonset)}</Row>
            <Row label={t('Rashi')}>{t('Sun in {a}, Moon in {b}', { a: t(p.sunRashi), b: t(p.moonRashi) })}</Row>
            <Row label={t('Lunar month')}>{t('{a} (amanta) · {b} (purnimanta)', { a: tMasa(t, p.lunar.masaAmanta), b: tMasa(t, p.lunar.masaPurnimanta) })}</Row>
            <Row label={t('Season')}>{t('{r} ritu · {a}', { r: t(p.lunar.ritu), a: t(p.lunar.ayana) })}</Row>
            <Row label={t('Year')}>{t('Vikram Samvat {v} · Shaka {s} · {name} (Shaka-style name; some panchangs use a different one)', { v: p.lunar.vikramSamvat, s: p.lunar.shakaYear, name: tc(t, 'samvat', p.lunar.samvatsara) })}</Row>
          </section>
        </div>

        {/* Muhurats */}
        <section className="card card-p" style={{ marginBottom: 20 }}>
          <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 12 }}>{t('Muhurats of the day')}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {[
              { s: brahma, q: 'good', t: 'The last stretch before the next sunrise. Quiet prayer, japa, meditation, study.' },
              { s: p.abhijit, q: p.varaIndex === 3 ? 'neutral' : 'best', t: p.varaIndex === 3 ? 'Considered an especially favourable midday window, but not counted on Wednesday in many traditions. Check with your family pandit.' : 'Considered an especially favourable midday window. Good for starting important work.' },
              { s: p.rahuKaal, q: 'avoid', t: 'Avoid starting new work, travel or purchases.' },
              { s: p.yamaganda, q: 'avoid', t: 'Avoid auspicious beginnings and travel.' },
              { s: p.gulika, q: 'avoid', t: 'What is begun now is believed to repeat; avoid loans and anything you would not wish repeated.' },
            ].map(x => (
              <div key={x.s.name} style={{ border: `1px solid ${QUALITY_COLOR[x.q].bd}`, background: QUALITY_COLOR[x.q].bg, borderRadius: 12, padding: '12px 14px' }}>
                <div style={{ fontWeight: 600, fontSize: 14.5, color: QUALITY_COLOR[x.q].fg }}>{t(x.s.name)}</div>
                <div style={{ fontSize: 15, margin: '2px 0 4px' }}>{span(x.s)}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>{t(x.t)}</div>
              </div>
            ))}
          </div>
          {abhClear?.trimmed && (
            <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 12, lineHeight: 1.6 }}>
              {abhParts[0]}<strong style={{ color: 'var(--ink)' }}>{t('{a} to {b}', { a: ft(abhClear.start), b: ft(abhClear.end) })}</strong>{abhParts[1]}
            </p>
          )}
          {cautionsToday.length > 0 && (
            <div style={{ marginTop: 14, border: '1px solid #E7C9A0', background: '#FFF8EC', borderRadius: 12, padding: '10px 14px' }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: '#8A4B08', marginBottom: 4 }}>{t('Cautions for the day')}</div>
              {cautionsToday.map(c => <p key={c} style={{ fontSize: 13.5, lineHeight: 1.6, margin: '2px 0', color: '#5C3A12' }}>{tCaution(t, c, tm)}</p>)}
            </div>
          )}
          {best.length === 0 && (
            <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 14, lineHeight: 1.65 }}>
              <strong style={{ color: 'var(--ink)' }}>{t('Best slots today:')}</strong> {t('no clearly favourable window for new beginnings today. It is a good day for worship, routine work and finishing tasks.')}
            </p>
          )}
          {best.length > 0 && (
            <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 14, lineHeight: 1.65 }}>
              <strong style={{ color: 'var(--ink)' }}>{t('Best slots today:')}</strong> {t('{x}.', { x: best.map(b => t('{a} to {b} ({h} hora, {c})', { a: ft(b.start), b: fe(b.end), h: tList(t, b.hora), c: tList(t, b.choghadiya) })).join('; ') })}
            </p>
          )}
        </section>

        {/* Focus of the day */}
        <section className="card card-p" style={{ marginBottom: 20 }}>
          <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 8 }}>{t('What the day favours')}</h2>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, fontSize: 14.5, lineHeight: 1.65 }}>
            <li><strong>{t('{x}:', { x: t(p.vara) })}</strong> {t(vara.text)} <span style={{ color: 'var(--muted2)' }}>{t('(Deity: {d}.)', { d: t(vara.deity) })}</span></li>
            <li><strong>{t(tl0.paksha)} {t(tl0.name)}</strong> {t('({nature} tithi, sacred to {deity}):', { nature: t(t0num === 15 || t0num === 30 ? 'Purna' : nature), deity: t(deity) })} {t(natureGuide.text)}</li>
            {nakG && <li><strong>{t(nak0.name)}</strong> {t('is a {g} nakshatra.', { g: t(nakG.name) })} {t(nakG.text)}</li>}
          </ul>
        </section>

        {/* Hour by hour */}
        <section className="card card-p" style={{ marginBottom: 20 }}>
          <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 4 }}>{t('Hour by hour: what to do when')}</h2>
          <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 14 }}>
            {t("Each row shows one stretch of the day with its hora (planetary hour) and Choghadiya. A new row starts whenever the hora, the Choghadiya or a muhurat changes, so the times match the cards above exactly. The rating is this app's simple combination of the two; Rahu Kaal is always marked to avoid new starts. See the day's cautions above. It does not consider your personal horoscope (janma nakshatra, tarabala, chandrabala) or the day's tithi, nakshatra, yoga and karana.")}
          </p>
          <style dangerouslySetInnerHTML={{ __html: '.hbh-cards{display:none}@media(max-width:700px){.hbh-table{display:none}.hbh-cards{display:block}}' }} />
          {[false, true].map(night => (
            <div key={String(night)} style={{ marginBottom: night ? 0 : 18 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
                {night ? <Moon size={15} /> : <Sun size={15} />} {t(night ? 'Night' : 'Day')}
              </h3>
              <div className="hbh-table" style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, minWidth: 640 }}>
                  <thead>
                    <tr style={{ textAlign: 'left', color: 'var(--muted2)', fontSize: 12 }}>
                      <th style={{ padding: '6px 8px', fontWeight: 600 }}>{t('Time')}</th>
                      <th style={{ padding: '6px 8px', fontWeight: 600 }}>{t('Hora')}</th>
                      <th style={{ padding: '6px 8px', fontWeight: 600 }}>{t('Rating')}</th>
                      <th style={{ padding: '6px 8px', fontWeight: 600 }}>{t('Good for')}</th>
                      <th style={{ padding: '6px 8px', fontWeight: 600 }}>{t('Avoid')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.filter(s => s.night === night).map(s => (
                      <tr key={s.start} style={{ borderTop: '1px solid #00000012', verticalAlign: 'top' }}>
                        <td style={{ padding: '9px 8px', whiteSpace: 'nowrap' }}>{t('{a} to {b}', { a: ft(s.start), b: fe(s.end) })}</td>
                        <td style={{ padding: '9px 8px' }}>
                          <div style={{ fontWeight: 600 }}>{tList(t, s.hora)}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted2)' }}>{t('{c} choghadiya', { c: tList(t, s.choghadiya) })}</div>
                        </td>
                        <td style={{ padding: '9px 8px' }}>
                          <Pill q={s.rating}>{t(s.rating)}</Pill>
                          {s.bonus.map(b => <div key={b} style={{ fontSize: 11.5, color: '#1B5E20', marginTop: 3 }}>{t(b)}</div>)}
                          {s.cautions.map(c => <div key={c} style={{ fontSize: 11.5, color: '#8B1A1A', marginTop: 3 }}>{t(c)}</div>)}
                        </td>
                        <td style={{ padding: '9px 8px', lineHeight: 1.5 }}>{s.goodFor.map(x => t(x)).join(', ')}</td>
                        <td style={{ padding: '9px 8px', lineHeight: 1.5, color: 'var(--muted)' }}>{s.avoid.length ? s.avoid.map(x => t(x)).join(', ') : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="hbh-cards">
                {plan.filter(s => s.night === night).map(s => (
                  <div key={s.start} style={{ borderTop: '1px solid #00000012', padding: '10px 0' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px' }}>
                      <strong style={{ fontSize: 14 }}>{t('{a} to {b}', { a: ft(s.start), b: fe(s.end) })}</strong>
                      <Pill q={s.rating}>{t(s.rating)}</Pill>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--muted2)', margin: '3px 0' }}>
                      {t('{h} hora', { h: tList(t, s.hora) })} · {t('{c} choghadiya', { c: tList(t, s.choghadiya) })}
                      {s.bonus.map(b => <span key={b} style={{ color: '#1B5E20' }}> · {t(b)}</span>)}
                      {s.cautions.map(c => <span key={c} style={{ color: '#8B1A1A' }}> · {t(c)}</span>)}
                    </div>
                    <div style={{ fontSize: 13.5, lineHeight: 1.5 }}><span style={{ color: 'var(--muted2)' }}>{t('Good for:')}</span> {s.goodFor.map(x => t(x)).join(', ')}</div>
                    {s.avoid.length > 0 && <div style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--muted)' }}><span style={{ color: 'var(--muted2)' }}>{t('Avoid:')}</span> {s.avoid.map(x => t(x)).join(', ')}</div>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Choghadiya */}
        <section className="card card-p" style={{ marginBottom: 20 }}>
          <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 12 }}>{t('Choghadiya')}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {[false, true].map(night => (
              <div key={String(night)}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{t(night ? 'Night' : 'Day')}</h3>
                {p.choghadiya.filter(c => c.night === night).map(c => (
                  <div key={c.start} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '6px 0', borderBottom: '1px solid #00000010', fontSize: 14 }}>
                    <span>{t('{a} to {b}', { a: ft(c.start), b: fe(c.end) })}</span>
                    <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>{t(c.name)} <Pill q={CHOG_GUIDE[c.name].quality}>{t(CHOG_GUIDE[c.name].quality === 'best' ? 'Best' : CHOG_GUIDE[c.name].quality === 'good' ? 'Good' : CHOG_GUIDE[c.name].quality === 'neutral' ? 'Neutral' : 'Avoid')}</Pill></span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <p style={{ fontSize: 12.5, color: 'var(--muted2)', lineHeight: 1.65 }}>
          {t("Calculated from the positions of the Sun and Moon for {city} (Lahiri ayanamsa, sunrise to sunrise, times in IST). Ratings are general guidance for the day. They do not consider your personal horoscope (janma nakshatra, tarabala, chandrabala), nor the day's tithi, nakshatra, yoga or karana. Customs differ by region, and panchangs can differ by a few minutes. Vikram Samvat is shown in the Chaitradi style. For weddings, grih pravesh and other major rituals, please confirm the final muhurat with your family priest or temple.", { city })}
        </p>
      </div>
    </div>
  )
}
