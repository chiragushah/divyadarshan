// ─────────────────────────────────────────────────────────────────────────────
// Festival date parsing + .ics reminder generation.
//
// The festival data carries human-readable 2026/2027 date strings (e.g.
// "8 November 2026", "19–26 March 2026", "~9 December 2027 (confirm locally)").
// This extracts a reliable single calendar date from them so we can show
// "upcoming" countdowns and generate an "Add to Calendar" reminder (.ics).
// Festivals whose timing is year-round or has no clean date (Satyanarayan,
// Pradosh, Appayya) are simply skipped — we never invent a date.
// ─────────────────────────────────────────────────────────────────────────────

import type { Festival } from '@/lib/data/festivals'

const MONTHS: Record<string, number> = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
}

// Find the LAST "<day> <Month> <year>" in a string (for ranges like
// "19–26 March 2026" this gives the final, anchor day; for a single date it is
// that date). Returns a Date at local midnight, or null.
function parseDateString(s: string | undefined, year: number): Date | null {
  if (!s) return null
  const re = new RegExp(`(\\d{1,2})\\s+(january|february|march|april|may|june|july|august|september|october|november|december)\\s+${year}`, 'gi')
  let m: RegExpExecArray | null
  let last: Date | null = null
  while ((m = re.exec(s)) !== null) {
    const day = parseInt(m[1], 10)
    const mon = MONTHS[m[2].toLowerCase()]
    if (mon !== undefined && day >= 1 && day <= 31) last = new Date(year, mon, day)
  }
  return last
}

export interface NextOccurrence {
  date: Date
  year: number
  display: string   // the human date text from the data
  approx: boolean   // true if the source text hedged ("~", "confirm locally")
  daysAway: number
}

// The next real occurrence of a festival on/after `from`, looking through the researched dates for 2026, 2027
// and 2028 in turn. Null when no clean date exists.
const YEARS = [2026, 2027, 2028] as const
const srcFor = (f: Festival, y: number) => (y === 2026 ? f.dates2026 : y === 2027 ? f.dates2027 : y === 2028 ? f.dates2028 : undefined)

export function nextOccurrence(f: Festival, from: Date = new Date()): NextOccurrence | null {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  let last: { date: Date; year: number; src: string } | null = null
  for (const y of YEARS) {
    const src = srcFor(f, y)
    const d = parseDateString(src, y)
    if (!d || !src) continue
    last = { date: d, year: y, src }
    if (d >= today) return { date: d, year: y, display: cleanDisplay(src), approx: isApprox(src), daysAway: Math.round((d.getTime() - today.getTime()) / 86400000) }
  }
  // Every known date has passed: keep the latest one as the forward-looking value, as before.
  if (!last) return null
  return { date: last.date, year: last.year, display: cleanDisplay(last.src), approx: isApprox(last.src), daysAway: Math.round((last.date.getTime() - today.getTime()) / 86400000) }
}

function isApprox(s: string): boolean {
  return /~|confirm|approx|varies|year-round|any /i.test(s)
}

function cleanDisplay(s: string): string {
  // Keep the first clause, drop trailing parenthetical for a tidy chip.
  let out = s.split(';')[0]
  out = (out.includes('(') ? out.split('(')[0] : out).trim()
  return out.replace(/^~\s*/, '')
}

function fmtICSDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}${m}${day}`
}

// Build an all-day .ics event with a reminder alarm 1 day before at 9am.
export function buildICS(opts: { title: string; date: Date; description?: string; url?: string }): string {
  const start = fmtICSDate(opts.date)
  const end = fmtICSDate(new Date(opts.date.getTime() + 86400000))
  const uid = `${start}-${opts.title.replace(/[^a-z0-9]/gi, '').toLowerCase()}@divyadarshanam`
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const esc = (t: string) => (t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DivyaDarshanam//Festival Reminders//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${esc(opts.title)}`,
    opts.description ? `DESCRIPTION:${esc(opts.description)}${opts.url ? esc('\n' + opts.url) : ''}` : '',
    opts.url ? `URL:${opts.url}` : '',
    'BEGIN:VALARM',
    'TRIGGER:-P1DT0H0M0S',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(opts.title)} is tomorrow`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean)
  return lines.join('\r\n')
}

// ── Multi-event .ics (used for prasad shopping reminders) ──────────────────
export interface ICSEvent { title: string; date: Date; description?: string; url?: string; alarmAt9am?: boolean }

export function buildMultiICS(events: ICSEvent[]): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const esc = (t: string) => (t || '').replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
  const lines: string[] = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DivyaDarshanam//Prasad Plan//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH']
  events.forEach((e, i) => {
    const start = fmtICSDate(e.date)
    const end = fmtICSDate(new Date(e.date.getTime() + 86400000))
    lines.push(
      'BEGIN:VEVENT',
      `UID:${start}-${i}-${e.title.replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 30)}@divyadarshanam`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${esc(e.title)}`,
    )
    if (e.description) lines.push(`DESCRIPTION:${esc(e.description + (e.url ? '\n' + e.url : ''))}`)
    if (e.url) lines.push(`URL:${e.url}`)
    if (e.alarmAt9am) lines.push('BEGIN:VALARM', 'TRIGGER;RELATED=START:PT9H', 'ACTION:DISPLAY', `DESCRIPTION:${esc(e.title)}`, 'END:VALARM')
    lines.push('END:VEVENT')
  })
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

// Exact calendar date a festival falls on in a given year (2026/2027 data), or null.
export function festivalDateInYear(f: Festival, year: number): Date | null {
  return parseDateString(srcFor(f, year), year)
}
