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
