// Parameter builders for the two WhatsApp templates. Template text to submit in Meta Business Manager is in docs/whatsapp-templates.md.
import { type PanchangDay, fmtTime, fmtEnd, tithiLabel } from './engine'
import { buildPlan, bestSlots, mergeWindows, abhijitClear, type PlanSlot } from './plan'

export function digestParams(p: PanchangDay): string[] {
  const tl = tithiLabel(p.tithiAtSunrise)
  const best = bestSlots(buildPlan(p), 2, p).map(b => `${fmtTime(b.start)}-${fmtEnd(b.end, p.dateKey)} (${b.hora})`).join(', ')
  const d = new Date(p.dateKey + 'T12:00:00Z').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
  return [
    d,                                                          // {{1}}
    p.location.name,                                            // {{2}}
    `${tl.paksha} ${tl.name} till ${fmtEnd(p.tithis[0].end, p.dateKey)}`, // {{3}}
    `${p.nakshatras[0].name} till ${fmtEnd(p.nakshatras[0].end, p.dateKey)}`, // {{4}}
    (a => (a ? `${fmtTime(a.start)}-${fmtTime(a.end)}` : p.varaIndex === 3 ? 'not counted on Wednesday by many' : 'overlaps a kaal today'))(abhijitClear(p)), // {{5}}
    `${fmtTime(p.rahuKaal.start)}-${fmtTime(p.rahuKaal.end)}`,  // {{6}}
    best || 'No clear window today',                                          // {{7}}
  ]
}

export function alertParams(p: PanchangDay, label: string, start: string, end: string, rating: string, goodFor: string): string[] {
  return [label, `${fmtTime(start)}-${fmtEnd(end, p.dateKey)}`, rating, goodFor, p.location.name]
}

export interface AlertEvent { key: string; label: string; start: string; end: string; rating: string; goodFor: string }

/** Moments worth an alert: Brahma, Abhijit, Rahu Kaal start, and each Excellent hora. */
export function alertEvents(p: PanchangDay): AlertEvent[] {
  const best = bestSlots(buildPlan(p), 6, p)   // excludes Bhadra, Amavasya, Mars and Saturn horas
  const ev: AlertEvent[] = [
    { key: 'brahma', label: 'Brahma Muhurta begins', start: p.brahmaMuhurta.start, end: p.brahmaMuhurta.end, rating: 'Excellent', goodFor: 'Meditation, japa, study' },
    ...((a => (a ? [{ key: 'abhijit', label: 'Abhijit Muhurat begins', start: a.start, end: a.end, rating: 'Excellent', goodFor: 'Any important new beginning' }] : []))(p.flags.includes('Amavasya') ? null : abhijitClear(p, true))),
    { key: 'rahu', label: 'Rahu Kaal begins', start: p.rahuKaal.start, end: p.rahuKaal.end, rating: 'Avoid new starts', goodFor: 'Routine work only' },
  ]
  mergeWindows(buildPlan(p), (s: PlanSlot) => s.rating === 'Excellent' && !s.night && s.cautions.length === 0 && !s.bonus.includes('Abhijit Muhurat'))
    .filter(w => Date.parse(w.end) - Date.parse(w.start) >= 15 * 60e3 && best.some(b => b.start < w.end && b.end > w.start))
    .forEach(s => ev.push({ key: `win-${s.start.slice(11, 16)}`, label: `Excellent window begins (${s.hora} hora, ${s.choghadiya})`, start: s.start, end: s.end, rating: s.rating, goodFor: s.goodFor.slice(0, 2).join(', ') }))
  // Quiet hours: nothing before 05:00 or after 21:30 IST.
  const istMin = (x: string) => { const d = new Date(Date.parse(x) + 5.5 * 3600e3); return d.getUTCHours() * 60 + d.getUTCMinutes() }
  return ev.filter(e => istMin(e.start) >= 300 && istMin(e.start) <= 1290)
}
