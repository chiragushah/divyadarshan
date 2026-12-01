import type { PanchangDay, HoraSpan } from './engine'
import { HORA_GUIDE, CHOG_GUIDE, nakshatraGuide, type Guide } from './guidance'
import { fmtTime, fmtEnd } from './engine'

export interface PlanSlot {
  start: string
  end: string
  hora: string
  night: boolean
  choghadiya: string
  rating: 'Excellent' | 'Good' | 'Neutral' | 'Avoid new starts'
  score: number
  goodFor: string[]
  avoid: string[]
  cautions: string[]   // Rahu Kaal / Yamaganda / Gulika overlaps
  bonus: string[]      // Abhijit etc.
}

const HORA_SCORE: Record<string, number> = { Jupiter: 2, Venus: 2, Mercury: 1, Moon: 1, Sun: 0, Mars: -1, Saturn: -1 }
const CHOG_SCORE: Record<string, number> = { Amrit: 2, Shubh: 2, Labh: 1, Chal: 0, Udveg: -1, Rog: -1, Kaal: -2 }

const t = (s: string) => new Date(s).getTime()
const iso = (ms: number) => new Date(ms).toISOString()
const MIN = 60e3

/**
 * The day's timeline, cut at every boundary that matters: hora, Choghadiya, Rahu Kaal, Yamaganda, Gulika,
 * Abhijit and Brahma Muhurta. Inside one row nothing changes, so every time shown here agrees exactly with
 * the muhurat cards and the Choghadiya table (no "mostly overlaps" approximations).
 */
export function buildPlan(p: PanchangDay): PlanSlot[] {
  const rise = t(p.sunrise), set = t(p.sunset), next = t(p.nextSunrise)
  const brahma = { start: next - 96 * MIN, end: next - 48 * MIN }   // the Brahma Muhurta before the next sunrise
  const abhijitOn = p.varaIndex !== 3                               // many traditions do not count Abhijit on Wednesday
  const windows: { name: string; start: number; end: number; kind: 'caution' | 'bonus' }[] = [
    { name: 'Rahu Kaal', start: t(p.rahuKaal.start), end: t(p.rahuKaal.end), kind: 'caution' },
    { name: 'Yamaganda', start: t(p.yamaganda.start), end: t(p.yamaganda.end), kind: 'caution' },
    { name: 'Gulika Kaal', start: t(p.gulika.start), end: t(p.gulika.end), kind: 'caution' },
    ...(abhijitOn ? [{ name: 'Abhijit Muhurat', start: t(p.abhijit.start), end: t(p.abhijit.end), kind: 'bonus' as const }] : []),
    { name: 'Brahma Muhurta', start: brahma.start, end: brahma.end, kind: 'bonus' },
  ]
  // Cut points, rounded to the nearest minute exactly as the clock times are displayed elsewhere on the page.
  // When two systems change within two minutes of each other, the named muhurat wins, then Choghadiya, then hora,
  // so a card's time is never shifted. A hora boundary that falls within two minutes of one simply follows it.
  const floor = (ms: number) => Math.round(ms / MIN) * MIN   // nearest minute
  const cut = new Map<number, number>()   // time -> priority
  const add = (ms: number, pr: number) => { const k = floor(ms); cut.set(k, Math.max(cut.get(k) ?? 0, pr)) }
  for (const h of p.hora) { add(t(h.start), 1); add(t(h.end), 1) }
  for (const c of p.choghadiya) { add(t(c.start), 2); add(t(c.end), 2) }
  for (const w of windows) { add(w.start, 3); add(w.end, 3) }
  add(rise, 4); add(set, 4); add(next, 4)
  const pts: number[] = []
  for (const k of [...cut.keys()].filter(x => x >= floor(rise) && x <= floor(next)).sort((x, y) => x - y)) {
    const last = pts[pts.length - 1]
    if (last !== undefined && k - last < 2 * MIN) {
      const a = cut.get(last) ?? 0, b = cut.get(k) ?? 0
      if (a >= 2 && b >= 2) { pts.push(k); continue }   // two named boundaries a minute apart: keep both, exactly
      if (b > a) pts[pts.length - 1] = k                // otherwise only the hora boundary gives way
      continue
    }
    pts.push(k)
  }

  const out: PlanSlot[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const s = pts[i], e = pts[i + 1], mid = (s + e) / 2
    // Look everything up against the same minute-aligned boundaries that are displayed.
    const h = p.hora.find((x: HoraSpan) => mid >= floor(t(x.start)) && mid < floor(t(x.end))) ?? p.hora[p.hora.length - 1]
    const chog = p.choghadiya.find(c => mid >= floor(t(c.start)) && mid < floor(t(c.end))) ?? p.choghadiya[p.choghadiya.length - 1]
    const inside = windows.filter(w => mid >= floor(w.start) && mid < floor(w.end))
    const cautions = inside.filter(w => w.kind === 'caution').map(w => w.name)
    const bonus = inside.filter(w => w.kind === 'bonus').map(w => w.name)
    let score = (HORA_SCORE[h.name] ?? 0) + (CHOG_SCORE[chog.name] ?? 0)
    // An Udveg, Rog or Kaal Choghadiya never rates above Neutral, whatever the hora.
    if ((CHOG_SCORE[chog.name] ?? 0) < 0 && score > 0) score = 0
    if (cautions.includes('Yamaganda')) score -= 1
    if (cautions.includes('Gulika Kaal')) score -= 1
    if (bonus.includes('Abhijit Muhurat')) score += 2
    if (bonus.includes('Brahma Muhurta')) score += 1
    // Gulika never rates above Good; Yamaganda and Amavasya never above Neutral. Rahu Kaal is always "avoid new starts".
    if (cautions.length && score > 2) score = 2
    if ((cautions.includes('Yamaganda') || p.flags.includes('Amavasya')) && score > 0) score = 0
    if (cautions.includes('Rahu Kaal')) score = Math.min(score, -1)
    const rating: PlanSlot['rating'] = score >= 3 ? 'Excellent' : score >= 1 ? 'Good' : score === 0 ? 'Neutral' : 'Avoid new starts'
    const hg: Guide = HORA_GUIDE[h.name]
    const cg: Guide = CHOG_GUIDE[chog.name]
    const goodFor = rating === 'Avoid new starts' ? hg.goodFor.slice(0, 2) : hg.goodFor
    const avoid = [...hg.avoid, ...(cg.quality === 'avoid' ? cg.avoid : [])].filter((x, k, a) => x && a.indexOf(x) === k)
    out.push({ start: iso(s), end: iso(e), hora: h.name, night: mid >= set, choghadiya: chog.name, rating, score, goodFor, avoid, cautions, bonus })
  }
  return out
}

/** Join neighbouring rows that pass `ok` into one window (names joined, lowest score kept). `sameRating` keeps differently rated rows apart. */
export function mergeWindows(plan: PlanSlot[], ok: (s: PlanSlot) => boolean, sameRating = true): PlanSlot[] {
  const out: PlanSlot[] = []
  for (const s of plan) {
    const last = out[out.length - 1]
    if (!ok(s)) continue
    if (last && last.end === s.start && (!sameRating || last.rating === s.rating) && last.night === s.night) {
      last.end = s.end
      if (s.score < last.score) { last.score = s.score; last.rating = s.rating }
      if (!last.hora.split(' / ').includes(s.hora)) last.hora += ' / ' + s.hora
      if (!last.choghadiya.split(' / ').includes(s.choghadiya)) last.choghadiya += ' / ' + s.choghadiya
      for (const b of s.bonus) if (!last.bonus.includes(b)) last.bonus.push(b)
    } else out.push({ ...s, bonus: [...s.bonus], cautions: [...s.cautions] })
  }
  return out
}

/** Bhadra: the stretches of the Hindu day ruled by Vishti karana, when auspicious beginnings are traditionally avoided. */
export function vishtiSpans(p: PanchangDay): { start: string; end: string }[] {
  const out: { start: string; end: string }[] = []
  let from = p.sunrise
  for (const k of p.karanas) { if (k.name.startsWith('Vishti')) out.push({ start: from, end: k.end }); from = k.end }
  return out
}

/** The part of Abhijit that is clear of Rahu Kaal and Yamaganda (null on Wednesday, or when under 15 minutes is left). */
export function abhijitClear(p: PanchangDay, strict = false): { start: string; end: string; trimmed: boolean } | null {
  if (p.varaIndex === 3) return null
  // strict (used for alerts): also clear of Gulika, and not at all during Bhadra.
  let s = t(p.abhijit.start), e = t(p.abhijit.end)
  const s0 = s, e0 = e
  if (strict && vishtiSpans(p).some(v => t(v.start) < e && t(v.end) > s)) return null
  for (const k of strict ? [p.rahuKaal, p.yamaganda, p.gulika] : [p.rahuKaal, p.yamaganda]) {
    const ks = t(k.start), ke = t(k.end)
    if (ke <= s || ks >= e) continue
    if (ks <= s) s = Math.min(e, ke)        // kaal covers the opening part
    else e = ks                             // kaal begins part-way through
  }
  if (e - s < 15 * MIN) return null
  return { start: iso(s), end: iso(e), trimmed: s !== s0 || e !== e0 }
}

/** Day-level cautions a traditional reader would check first. Shown as a banner; they do not change the hourly ratings. */
export function dayCautions(p: PanchangDay): string[] {
  const out: string[] = []
  if (p.flags.includes('Amavasya')) out.push('Amavasya: a day for ancestors, charity and japa. New ventures are usually not begun today.')
  for (const v of vishtiSpans(p)) out.push(`Bhadra (Vishti karana) from ${fmtEnd(v.start, p.dateKey)} to ${fmtEnd(v.end, p.dateKey)}: auspicious beginnings are traditionally avoided.`)
  const y = p.yogas[0]?.name
  if (y === 'Vyatipata' || y === 'Vaidhriti') out.push(`${y} yoga until ${fmtEnd(p.yogas[0].end, p.dateKey)}: traditionally avoided for auspicious beginnings.`)
  const tn = ((p.tithiAtSunrise - 1) % 15) + 1
  if ([4, 9, 14].includes(tn)) out.push('Rikta tithi (Chaturthi, Navami or Chaturdashi): generally not chosen for new beginnings; good for worship and for finishing tasks.')
  const ng = nakshatraGuide(p.nakshatras[0]?.name)
  if (ng && /Ugra|Tikshna/.test(ng.name)) out.push(`${p.nakshatras[0].name} is a ${ng.name} nakshatra (until ${fmtEnd(p.nakshatras[0].end, p.dateKey)}): not usually chosen for auspicious beginnings.`)
  return out
}

/**
 * The best windows for new work: clear of every kaal and of Bhadra, never in a Mars or Saturn hora or a poor Choghadiya,
 * daytime first (a night window only if it ends by 10 PM), at least 15 minutes long, in clock order. None on Amavasya.
 */
export function bestSlots(plan: PlanSlot[], n = 3, p?: PanchangDay): PlanSlot[] {
  if (p?.flags.includes('Amavasya')) return []
  const bhadra = p ? vishtiSpans(p).map(v => [t(v.start), t(v.end)]) : []
  const tenPm = p ? t(p.dateKey + 'T22:00:00+05:30') : Infinity
  const ok = (s: PlanSlot) => s.cautions.length === 0 && s.score >= 1 && !['Mars', 'Saturn'].includes(s.hora)
    && ['Amrit', 'Shubh', 'Labh', 'Chal'].includes(s.choghadiya)
    && !bhadra.some(([a, b]) => t(s.start) < b && t(s.end) > a)
    && (!s.night || t(s.end) <= tenPm)
  return mergeWindows(plan, ok, false)
    .filter(w => t(w.end) - t(w.start) >= 15 * MIN)
    .sort((a, b) => Number(a.night) - Number(b.night) || b.score - a.score || (t(b.end) - t(b.start)) - (t(a.end) - t(a.start)))
    .slice(0, n)
    .sort((a, b) => t(a.start) - t(b.start))
}
