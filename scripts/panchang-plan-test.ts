// Checks that the hour-by-hour plan agrees exactly with the muhurat cards and the Choghadiya table.
import { computePanchang, fmtTime } from '../lib/panchang/engine'
import { buildPlan, bestSlots } from '../lib/panchang/plan'
import { CITIES } from '../lib/cityCoords'
const f = (s: any) => fmtTime(s.start) + '-' + fmtTime(s.end)
// consistency check across cities and a year
let bad = 0, n = 0, minLen = 1e9, rows = 0, noBest = 0
const T = (x: string) => Date.parse(x)
for (const c of (CITIES as any[]).slice(0, 25)) for (let d = 0; d < 366; d += 3) {
  const dt = new Date(Date.UTC(2026, 0, 1 + d)); const q = computePanchang(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), c)
  const plan = buildPlan(q); n++; rows += plan.length
  // tiles the day
  for (let i = 1; i < plan.length; i++) if (plan[i].start !== plan[i - 1].end) bad++
  if (fmtTime(plan[0].start) !== fmtTime(q.sunrise) || fmtTime(plan[plan.length - 1].end) !== fmtTime(q.nextSunrise)) bad++
  for (const s of plan) minLen = Math.min(minLen, (T(s.end) - T(s.start)) / 60e3)
  // every named window's displayed start/end is a row boundary, and rows inside it carry the tag (and none outside)
  const wins: [string, any][] = [['Rahu Kaal', q.rahuKaal], ['Yamaganda', q.yamaganda], ['Gulika Kaal', q.gulika]]
  if (q.varaIndex !== 3) wins.push(['Abhijit Muhurat', q.abhijit])
  for (const [name, w] of wins) {
    const tagged = plan.filter(s => s.cautions.includes(name) || s.bonus.includes(name))
    if (!tagged.length || fmtTime(tagged[0].start) !== fmtTime(w.start) || fmtTime(tagged[tagged.length - 1].end) !== fmtTime(w.end)) { bad++; if (bad < 6) console.log('MISMATCH', c.name, q.dateKey, name, f(w), tagged.map(f)) }
  }
  // choghadiya boundaries are row boundaries
  const starts = new Set(plan.map(s => fmtTime(s.start)))
  for (const ch of q.choghadiya) if (!starts.has(fmtTime(ch.start))) { bad++; if (bad < 6) console.log('CHOG', c.name, q.dateKey, f(ch)) }
  if (plan.some(s => s.cautions.includes('Rahu Kaal') && s.rating !== 'Avoid new starts')) bad++
  if (plan.some(s => s.cautions.length && s.rating === 'Excellent')) bad++
  const b = bestSlots(plan, 3, q); if (!b.length) noBest++
  if (b.some(x => x.cautions.length || /Mars|Saturn/.test(x.hora) || /Udveg|Rog|Kaal/.test(x.choghadiya))) bad++
  if (q.flags.includes('Amavasya') && b.length) bad++
  if (plan.some(s => /Udveg|Rog|Kaal/.test(s.choghadiya) && s.rating === 'Excellent')) bad++
  if (plan.some(s => s.cautions.includes('Yamaganda') && (s.rating === 'Excellent' || s.rating === 'Good'))) bad++
}
console.log({ days: n, bad, minLenMin: minLen, avgRows: (rows / n).toFixed(1), noBest })
if (bad) { console.error('PLAN TEST FAILED'); process.exit(1) }
