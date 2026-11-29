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
const overlaps = (aS: number, aE: number, bS: string, bE: string) => Math.min(aE, t(bE)) - Math.max(aS, t(bS)) > (aE - aS) * 0.3

export function buildPlan(p: PanchangDay): PlanSlot[] {
  return p.hora.map((h: HoraSpan) => {
    const s = t(h.start), e = t(h.end), mid = (s + e) / 2
    const chog = p.choghadiya.find(c => mid >= t(c.start) && mid < t(c.end))!
    const cautions: string[] = []
    const bonus: string[] = []
    let score = (HORA_SCORE[h.name] ?? 0) + (CHOG_SCORE[chog.name] ?? 0)
    if (overlaps(s, e, p.rahuKaal.start, p.rahuKaal.end)) { cautions.push('Rahu Kaal'); score -= 2 }
    if (overlaps(s, e, p.yamaganda.start, p.yamaganda.end)) { cautions.push('Yamaganda'); score -= 1 }
    if (overlaps(s, e, p.gulika.start, p.gulika.end)) { cautions.push('Gulika Kaal'); score -= 1 }
    // Many traditions do not count Abhijit on Wednesday, so it earns no bonus then.
    if (p.varaIndex !== 3 && overlaps(s, e, p.abhijit.start, p.abhijit.end)) { bonus.push('Abhijit Muhurat'); score += 2 }
    // Brahma Muhurta precedes sunrise, so it falls in the last night hora, before the next sunrise.
    const nr = t(p.nextSunrise)
    if (overlaps(s, e, new Date(nr - 96 * 60e3).toISOString(), new Date(nr - 48 * 60e3).toISOString())) { bonus.push('Brahma Muhurta'); score += 1 }
    // A bonus never lifts a slot that sits in a kaal (Rahu/Yama/Gulika) above Good.
    if ((cautions.length || p.flags.includes('Amavasya')) && score > 2) score = 2
    const rating: PlanSlot['rating'] = score >= 3 ? 'Excellent' : score >= 1 ? 'Good' : score === 0 ? 'Neutral' : 'Avoid new starts'
    const hg: Guide = HORA_GUIDE[h.name]
    const cg: Guide = CHOG_GUIDE[chog.name]
    // Suggested activities: the hora lord's activities, trimmed when the slot is poor.
    const goodFor = rating === 'Avoid new starts' ? hg.goodFor.slice(0, 2) : hg.goodFor
    const avoid = [...hg.avoid, ...(cg.quality === 'avoid' ? cg.avoid : [])].filter((x, i, a) => x && a.indexOf(x) === i)
    return { start: h.start, end: h.end, hora: h.name, night: h.night, choghadiya: chog.name, rating, score, goodFor, avoid, cautions, bonus }
  })
}

/** Best contiguous-ish windows of the day for a quick "best times" summary. */
export function bestSlots(plan: PlanSlot[], n = 3): PlanSlot[] {
  return [...plan].filter(s => s.score >= 3 && s.cautions.length === 0).sort((a, b) => b.score - a.score).slice(0, n).sort((a, b) => t(a.start) - t(b.start))
}
