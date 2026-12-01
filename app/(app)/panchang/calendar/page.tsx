import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CITIES } from '@/lib/cityCoords'
import { FESTIVALS } from '@/lib/data/festivals'
import { festivalDateInYear } from '@/lib/festivalDates'
import { computePanchang, todayIST, fmtTime, tithiLabel } from '@/lib/panchang/engine'
import { resolveCity, key, first } from '@/components/panchang/panchangUi'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Panchang Calendar',
  description: 'Day-wise Hindu calendar for the month: tithi, nakshatra, Ekadashi, Purnima, Amavasya, Sankashti and festivals, for any city in India.',
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function PanchangCalendarPage({ searchParams }: { searchParams: { month?: string | string[]; city?: string | string[] } }) {
  const t = todayIST()
  const mm = /^(\d{4})-(\d{2})$/.exec(first(searchParams.month) ?? '')
  let y = mm ? +mm[1] : t.y
  let m = mm ? +mm[2] : t.m
  if (m < 1 || m > 12 || y < 1950 || y > 2100) { y = t.y; m = t.m }
  const loc = resolveCity(first(searchParams.city))
  const daysIn = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const firstDow = new Date(Date.UTC(y, m - 1, 1)).getUTCDay()
  const todayKey = key(t.y, t.m, t.d)

  const days = Array.from({ length: daysIn }, (_, i) => computePanchang(y, m, i + 1, loc))
  const festivalsByDay: Record<number, { slug: string; name: string; emoji: string }[]> = {}
  for (const f of FESTIVALS) {
    const fd = festivalDateInYear(f, y)
    if (fd && fd.getFullYear() === y && fd.getMonth() + 1 === m) (festivalsByDay[fd.getDate()] ||= []).push(f)
  }

  const prev = m === 1 ? { y: y - 1, m: 12 } : { y, m: m - 1 }
  const next = m === 12 ? { y: y + 1, m: 1 } : { y, m: m + 1 }
  const mq = (o: { y: number; m: number }) => `/panchang/calendar?month=${o.y}-${String(o.m).padStart(2, '0')}&city=${encodeURIComponent(loc.name)}`

  const cells: (typeof days[number] | null)[] = [...Array(firstDow).fill(null), ...days]
  while (cells.length % 7) cells.push(null)

  const flagColor: Record<string, string> = { Ekadashi: '#1B5E20', Purnima: '#B07A00', Amavasya: '#333', Pradosh: '#6A1B9A', 'Sankashti Chaturthi': '#C0570A', 'Vinayaka Chaturthi': '#C0570A' }
  const showFlags = ['Ekadashi', 'Purnima', 'Amavasya', 'Pradosh', 'Sankashti Chaturthi', 'Vinayaka Chaturthi']

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, #8B1A1A 0%, #C0570A 100%)', color: 'white', padding: '36px 24px 40px' }}>
        <div className="max-w-6xl mx-auto">
          <Link href="/panchang" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 13, marginBottom: 12 }}>
            <ArrowLeft size={15} /> Daily panchang
          </Link>
          <h1 className="font-serif" style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 600, color: 'white', marginBottom: 6 }}>Panchang calendar, {MONTHS[m - 1]} {y}</h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.92)' }}>Tithi and nakshatra at sunrise for {loc.name}. Tap a day for muhurats and the hour-by-hour guide.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <form method="get" action="/panchang/calendar" className="card card-p" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 18 }}>
          <Link href={mq(prev)} aria-label="Previous month" className="btn btn-ghost" style={{ padding: '6px 10px' }}><ArrowLeft size={16} /></Link>
          <input type="month" name="month" defaultValue={`${y}-${String(m).padStart(2, '0')}`} style={{ padding: '7px 10px', border: '1px solid #00000025', borderRadius: 8, fontSize: 14 }} aria-label="Month" />
          <select name="city" defaultValue={loc.name} style={{ padding: '7px 10px', border: '1px solid #00000025', borderRadius: 8, fontSize: 14, maxWidth: 220 }} aria-label="City">
            {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
          <button type="submit" className="btn btn-primary" style={{ padding: '7px 16px' }}>Show</button>
          <Link href={mq(next)} aria-label="Next month" className="btn btn-ghost" style={{ padding: '6px 10px' }}><ArrowRight size={16} /></Link>
        </form>

        <style dangerouslySetInnerHTML={{ __html: `
          .pcal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; }
          .pcal-dow-m { display: none; }
          @media (max-width: 720px) {
            .pcal-head, .pcal-empty { display: none; }
            .pcal-grid { grid-template-columns: 1fr; }
            .pcal-cell { min-height: 0 !important; }
            .pcal-dow-m { display: inline; }
          }
        ` }} />
        <div className="pcal-grid pcal-head" style={{ marginBottom: 6 }}>
          {DOW.map(x => <div key={x} style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted2)', textAlign: 'center' }}>{x}</div>)}
        </div>
        <div className="pcal-grid">
          {cells.map((c, i) => {
            if (!c) return <div key={i} className="pcal-empty" />
            const day = +c.dateKey.slice(8)
            const tl = tithiLabel(c.tithiAtSunrise)
            const fl = c.flags.filter(f => showFlags.includes(f))
            const fests = festivalsByDay[day] ?? []
            const isToday = c.dateKey === todayKey
            return (
              <Link key={c.dateKey} href={`/panchang?date=${c.dateKey}&city=${encodeURIComponent(loc.name)}`} className="card pcal-cell" style={{ padding: '8px 9px', textDecoration: 'none', color: 'inherit', minHeight: 112, display: 'block', outline: isToday ? '2px solid var(--crimson)' : undefined }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span className="font-serif" style={{ fontSize: 19, fontWeight: 600 }}>{day} <span className="pcal-dow-m" style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted2)' }}>{DOW[c.varaIndex]}</span></span>
                  <span style={{ fontSize: 10.5, color: 'var(--muted2)' }}>{fmtTime(c.sunrise)}</span>
                </div>
                <div style={{ fontSize: 12.5, lineHeight: 1.35, marginTop: 2 }}>{tl.paksha === 'Shukla' ? 'S' : 'K'} {tl.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', lineHeight: 1.35 }}>{c.nakshatras[0].name}</div>
                {fl.map(f => <div key={f} style={{ fontSize: 11, fontWeight: 700, color: flagColor[f] ?? '#8B1A1A', marginTop: 2 }}>{f}</div>)}
                {fests.slice(0, 2).map(f => <div key={f.slug} style={{ fontSize: 11, color: 'var(--crimson)', marginTop: 2, lineHeight: 1.3 }}>{f.emoji} {f.name}</div>)}
              </Link>
            )
          })}
        </div>
        <p style={{ fontSize: 12.5, color: 'var(--muted2)', marginTop: 16, lineHeight: 1.6 }}>
          S = Shukla (bright fortnight), K = Krishna (dark fortnight). Each day shows the tithi and nakshatra at sunrise; one tithi can end during the day, so the daily page lists every change with its time. Festival dates come from our festival guides; confirm local observance with your temple.
        </p>
      </div>
    </div>
  )
}
