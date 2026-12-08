import { CITIES } from '@/lib/cityCoords'
import type { Location } from '@/lib/panchang/engine'

export const DEFAULT_CITY = 'Mumbai'

export function resolveCity(name: string | undefined | null): Location {
  const c = CITIES.find(x => x.name.toLowerCase() === (name ?? '').toLowerCase()) ?? CITIES.find(x => x.name === DEFAULT_CITY)!
  return { name: c.name, lat: c.lat, lng: c.lng }
}

export function addDays(y: number, m: number, d: number, n: number) {
  const t = new Date(Date.UTC(y, m - 1, d + n))
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }
}
export const key = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`

export const QUALITY_COLOR: Record<string, { bg: string; fg: string; bd: string }> = {
  best: { bg: '#2E7D3218', fg: '#1B5E20', bd: '#2E7D3250' },
  Excellent: { bg: '#2E7D3218', fg: '#1B5E20', bd: '#2E7D3250' },
  good: { bg: '#C0570A14', fg: '#8A3F06', bd: '#C0570A40' },
  Good: { bg: '#C0570A14', fg: '#8A3F06', bd: '#C0570A40' },
  neutral: { bg: '#00000008', fg: '#555', bd: '#00000020' },
  Neutral: { bg: '#00000008', fg: '#555', bd: '#00000020' },
  avoid: { bg: '#8B1A1A14', fg: '#8B1A1A', bd: '#8B1A1A40' },
  'Avoid new starts': { bg: '#8B1A1A14', fg: '#8B1A1A', bd: '#8B1A1A40' },
}

/** Next.js gives string | string[] | undefined for query params; take the first value. */
export function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v
}

// ── display helpers for Hindi (the lib keeps English; we translate only what is shown) ──
type TLike = (text: string, vars?: Record<string, string | number>) => string

const HI_MON: Record<string, string> = { Jan: 'जनवरी', Feb: 'फ़रवरी', Mar: 'मार्च', Apr: 'अप्रैल', May: 'मई', Jun: 'जून', Jul: 'जुलाई', Aug: 'अगस्त', Sep: 'सितंबर', Sept: 'सितंबर', Oct: 'अक्टूबर', Nov: 'नवंबर', Dec: 'दिसंबर' }

/** '06:42 AM' → 'सुबह 6:42'; '01:05 AM, 9 Dec' → 'रात 1:05, 9 दिसंबर'. Anything else is returned unchanged. */
export function hiTime(s: string): string {
  const m = /^(\d{1,2}):(\d{2})[\s ]*([AaPp])\.?[Mm]\.?(?:,\s*(\d{1,2})\s+([A-Za-z]+))?$/.exec(s.trim())
  if (!m) return s
  const h12 = +m[1] % 12
  const pm = m[3].toUpperCase() === 'P'
  const h24 = h12 + (pm ? 12 : 0)
  const part = h24 >= 4 && h24 < 12 ? 'सुबह' : h24 >= 12 && h24 < 16 ? 'दोपहर' : h24 >= 16 && h24 < 20 ? 'शाम' : 'रात'
  const out = `${part} ${h12 === 0 ? 12 : h12}:${m[2]}`
  return m[4] ? `${out}, ${m[4]} ${HI_MON[m[5]] ?? m[5]}` : out
}

/** A time formatter for the reader's language: Hindi times get सुबह/दोपहर/शाम/रात, English stays as it is. */
export const timeFor = (lang: string) => (s: string) => (lang === 'hi' ? hiTime(s) : s)

/**
 * Translate a name that means different things in different places (e.g. Jyeshtha the month vs the nakshatra).
 * Looks up '<ctx>:<name>' first and falls back to the plain name.
 */
export function tc(t: TLike, ctx: string, name: string): string {
  const k = `${ctx}:${name}`
  const v = t(k)
  return v === k ? t(name) : v
}

/** 'Jupiter / Venus' → each part translated. */
export const tList = (t: TLike, s: string, ctx?: string) => s.split(' / ').map(x => (ctx ? tc(t, ctx, x) : t(x))).join(' / ')

/** Lunar month name, with the 'Adhik ' prefix handled. */
export function tMasa(t: TLike, s: string): string {
  if (s.startsWith('Adhik ')) return t('Adhik {m}', { m: tc(t, 'month', s.slice(6)) })
  return tc(t, 'month', s)
}

/** Translate one line from dayCautions() (lib/panchang/plan.ts), which builds some lines with times and names in them. */
export function tCaution(t: TLike, c: string, tm: (s: string) => string): string {
  let m = /^Bhadra \(Vishti karana\) from (.+) to (.+): auspicious beginnings are traditionally avoided\.$/.exec(c)
  if (m) return t('Bhadra (Vishti karana) from {a} to {b}: auspicious beginnings are traditionally avoided.', { a: tm(m[1]), b: tm(m[2]) })
  m = /^(\S+) yoga until (.+): traditionally avoided for auspicious beginnings\.$/.exec(c)
  if (m) return t('{y} yoga until {e}: traditionally avoided for auspicious beginnings.', { y: tc(t, 'yoga', m[1]), e: tm(m[2]) })
  m = /^(.+) is a (.+ \(.+\)) nakshatra \(until (.+)\): not usually chosen for auspicious beginnings\.$/.exec(c)
  if (m) return t('{n} is a {g} nakshatra (until {e}): not usually chosen for auspicious beginnings.', { n: t(m[1]), g: t(m[2]), e: tm(m[3]) })
  return t(c)
}
