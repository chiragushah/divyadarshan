import type { Metadata } from 'next'
import Link from 'next/link'
import { FESTIVALS } from '@/lib/data/festivals'
import { nextOccurrence } from '@/lib/festivalDates'
import AddToCalendar from '@/components/festival/AddToCalendar'
import RemindMe from '@/components/festival/RemindMe'
import AllToCalendar from '@/components/festival/AllToCalendar'
import TodayPanchangStrip from '@/components/panchang/TodayPanchangStrip'
import { CalendarDays, ArrowLeft } from 'lucide-react'
import { getT, getLang } from '@/lib/i18n/server'
import { fmtDate } from '@/lib/i18n'
import { festivalL } from '@/lib/i18n/content'

export const dynamic = 'force-dynamic'

export function generateMetadata(): Metadata {
  const t = getT()
  return {
    title: t('Upcoming Festivals & Reminders | DivyaDarshanam'),
    description: t('See which Hindu festivals and vrats are coming up next, with a countdown — and add a reminder to your calendar in one tap.'),
  }
}

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export default function UpcomingFestivalsPage() {
  const t = getT()
  const lang = getLang()
  const now = new Date()
  const items = FESTIVALS
    .map(f => ({ f, occ: nextOccurrence(f, now) }))
    .filter((x): x is { f: typeof x.f; occ: NonNullable<typeof x.occ> } => x.occ !== null)
    .sort((a, b) => a.occ.daysAway - b.occ.daysAway)
    .slice(0, 40)
    .map(x => ({ ...x, fl: festivalL(x.f, lang) }))

  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #8B1A1A 0%, #C0570A 100%)', color: 'white', padding: '40px 24px 48px' }}>
        <div className="max-w-5xl mx-auto">
          <Link href="/festivals" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 13, marginBottom: 14 }}>
            <ArrowLeft size={15} /> {t('All festivals')}
          </Link>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', opacity: 0.85, marginBottom: 10 }}>
            {t('Upcoming & Reminders')}
          </div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 600, lineHeight: 1.1, marginBottom: 12, color: 'white' }}>
            {t('What’s coming up next')}
          </h1>
          <p style={{ fontSize: 15.5, maxWidth: 640, lineHeight: 1.7, color: 'rgba(255,255,255,0.92)' }}>
            {t('The next festivals and vrats, in order, with a countdown. Tap “Add reminder” to drop any one into your own calendar, or get an email reminder from us before the day.')}
          </p>
          <AllToCalendar events={items.filter(x => !x.occ.approx).map(({ f, fl, occ }) => ({ title: `${fl.name} — DivyaDarshanam`, iso: occ.date.toISOString(), url: `https://divyadarshanam.org/festivals/${f.slug}`, note: fl.significance.slice(0, 180) }))} />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <TodayPanchangStrip />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {items.map(({ f, fl, occ }) => {
            const d = occ.date
            // Hindi has no common short month names, so Hindi readers see the full month.
            const monthLabel = lang === 'hi' ? fmtDate(d, lang, { month: 'long' }) : MONTH_SHORT[d.getMonth()]
            const dateChip = lang === 'hi' ? fmtDate(d, lang) : `${d.getDate()} ${MONTH_SHORT[d.getMonth()]} ${d.getFullYear()}`
            const countdown = occ.daysAway === 0 ? t('Today')
              : occ.daysAway === 1 ? t('Tomorrow')
                : t('in {n} days', { n: occ.daysAway })
            return (
              <div key={f.slug} className="card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                {/* Date block */}
                <div style={{ textAlign: 'center', minWidth: 64, flexShrink: 0 }}>
                  <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1, color: 'var(--crimson)' }}>{d.getDate()}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--muted2)' }}>{monthLabel}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted2)' }}>{d.getFullYear()}</div>
                </div>

                {/* Body */}
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    <Link href={`/festivals/${f.slug}`} className="font-serif" style={{ fontSize: 18, fontWeight: 600, color: 'var(--ink)', textDecoration: 'none' }}>{fl.name}</Link>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 9px', borderRadius: 100, background: occ.daysAway <= 7 ? '#FEE4E2' : 'var(--sandstone)', color: occ.daysAway <= 7 ? '#B42318' : 'var(--muted2)' }}>
                      {countdown}{occ.approx ? ` · ${t('approx')}` : ''}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--muted2)', marginBottom: 6 }}>
                    {fl.deity.split(/[;(]/)[0].trim()} · {dateChip}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.55, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {fl.significance}
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', flexShrink: 0 }}>
                  <AddToCalendar
                    title={`${fl.name} — DivyaDarshanam`}
                    dateISO={d.toISOString()}
                    description={fl.significance.slice(0, 180)}
                    url={`https://divyadarshanam.org/festivals/${f.slug}`}
                    compact
                  />
                  <RemindMe slug={f.slug} name={fl.name} compact />
                  <Link href={`/festivals/${f.slug}`} style={{ fontSize: 12, fontWeight: 600, color: 'var(--crimson)', textDecoration: 'none' }}>{t('Read guide →')}</Link>
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--muted2)' }}>
          <CalendarDays size={14} />
          <span>{t('Dates follow the Hindu calendar and shift each year; a few are marked “approx” — confirm locally before travel. Year-round vrats (Satyanarayan, Pradosh) aren’t listed here.')}</span>
        </div>
      </div>
    </div>
  )
}
