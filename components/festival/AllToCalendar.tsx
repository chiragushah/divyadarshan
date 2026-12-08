'use client'
import { CalendarRange } from 'lucide-react'
import { buildMultiICS } from '@/lib/festivalDates'

// One .ics file with every upcoming festival, each with a 9 am alert on the day.
export default function AllToCalendar({ events }: { events: { title: string; iso: string; url: string; note: string }[] }) {
  function go() {
    const ics = buildMultiICS(events.map(e => ({ title: e.title, date: new Date(e.iso), description: e.note, url: e.url, alarmAt9am: true })))
      .replace('Prasad Plan', 'Festival Calendar')
    const href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
    const a = document.createElement('a'); a.href = href; a.download = 'divyadarshanam-festivals.ics'
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(href), 1000)
  }
  return (
    <button onClick={go} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 100, border: 'none', background: '#FFD700', color: '#1A0A00', fontWeight: 700, fontSize: 14, cursor: 'pointer', marginTop: 16 }}>
      <CalendarRange size={16} /> Add all {events.length} to my calendar
    </button>
  )
}
