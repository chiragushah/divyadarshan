import type { PanchangDay, HoraSpan } from './engine'
import { HORA_GUIDE, CHOG_GUIDE, type Guide } from './guidance'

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
  // Cut points, floored to the minute exactly as the clock times are displayed elsewhere on the page.
  // When two systems change within two minutes of each other, the named muhurat wins, then Choghadiya, then hora,
  // so a card's time is never shifted. A hora boundary that falls within two minutes of one simply follows it.
  const floor = (ms: number) => Math.floor(ms / MIN) * MIN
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
    const h = p.hora.find((x: HoraSpan) => mid >= t(x.start) && mid < t(x.end)) ?? p.hora[p.hora.length - 1]
    const chog = p.choghadiya.find(c => mid >= t(c.start) && mid < t(c.end)) ?? p.choghadiya[p.choghadiya.length - 1]
    const inside = windows.filter(w => mid >= w.start && mid < w.end)
    const cautions = inside.filter(w => w.kind === 'caution').map(w => w.name)
    const bonus = inside.filter(w => w.kind === 'bonus').map(w => w.name)
    let score = (HORA_SCORE[h.name] ?? 0) + (CHOG_SCORE[chog.name] ?? 0)
    if (cautions.includes('Yamaganda')) score -= 1
    if (cautions.includes('Gulika Kaal')) score -= 1
    if (bonus.includes('Abhijit Muhurat')) score += 2
    if (bonus.includes('Brahma Muhurta')) score += 1
    // Yamaganda, Gulika and Amavasya never rate above Good. Rahu Kaal is always "avoid new starts".
    if ((cautions.length || p.flags.includes('Amavasya')) && score > 2) score = 2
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

/** Join neighbouring rows that pass `ok` and share a rating into one window (names joined, lowest score kept). */
export function mergeWindows(plan: PlanSlot[], ok: (s: PlanSlot) => boolean): PlanSlot[] {
  const out: PlanSlot[] = []
  for (const s of plan) {
    const last = out[out.length - 1]
    if (!ok(s)) continue
    if (last && last.end === s.start && last.rating === s.rating && last.night === s.night) {
      last.end = s.end
      last.score = Math.min(last.score, s.score)
      if (!last.hora.split(' / ').includes(s.hora)) last.hora += ' / ' + s.hora
      if (!last.choghadiya.split(' / ').includes(s.choghadiya)) last.choghadiya += ' / ' + s.choghadiya
      for (const b of s.bonus) if (!last.bonus.includes(b)) last.bonus.push(b)
    } else out.push({ ...s, bonus: [...s.bonus], cautions: [...s.cautions] })
  }
  return out
}

/** The best windows for new work: clear of every kaal, daytime first, at least 15 minutes long, in clock order. */
export function bestSlots(plan: PlanSlot[], n = 3): PlanSlot[] {
  const clear = (s: PlanSlot) => s.cautions.length === 0
  const long = (w: PlanSlot) => t(w.end) - t(w.start) >= 15 * MIN
  let c = mergeWindows(plan, s => clear(s) && s.rating === 'Excellent').filter(long)
  if (c.filter(w => !w.night).length < n) c = c.concat(mergeWindows(plan, s => clear(s) && s.rating === 'Good' && !s.night && ['Amrit', 'Shubh', 'Labh', 'Chal'].includes(s.choghadiya)).filter(long))
  return c
    .sort((a, b) => Number(a.night) - Number(b.night) || b.score - a.score || t(a.start) - t(b.start))
    .slice(0, n)
    .sort((a, b) => t(a.start) - t(b.start))
}
