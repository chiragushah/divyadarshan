import { NextRequest, NextResponse } from 'next/server'
import { findCity } from '@/lib/cityCoords'
import { INDIA_STATES } from '@/lib/places'
import connectDB from '@/lib/mongodb/connect'
import { Temple } from '@/models'

export const dynamic = 'force-dynamic'

// Finds a town or village from place + state + country. Big cities come from our own list; everything else
// is looked up on OpenStreetMap (Nominatim), and answers are remembered so the same place is never asked twice.
const cache = new Map<string, { at: number; v: any }>()
const TTL = 30 * 864e5
let last = 0

async function nominatim(q: string, countryCode?: string) {
  const wait = Math.max(0, last + 1100 - Date.now()); last = Date.now() + wait   // their rule: at most one request a second
  if (wait) await new Promise(r => setTimeout(r, wait))
  const u = new URL('https://nominatim.openstreetmap.org/search')
  u.searchParams.set('format', 'jsonv2'); u.searchParams.set('limit', '1'); u.searchParams.set('addressdetails', '1'); u.searchParams.set('q', q)
  if (countryCode) u.searchParams.set('countrycodes', countryCode)
  const r = await fetch(u, { headers: { 'User-Agent': 'DivyaDarshanam/1.0 (https://divyadarshanam.org; contact via site)', 'Accept-Language': 'en' }, signal: AbortSignal.timeout(8000) })
  if (!r.ok) return null
  const j = await r.json()
  return j?.[0] ? { lat: Number(j[0].lat), lng: Number(j[0].lon), label: String(j[0].display_name || q) } : null
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  const clean = (s: string | null, n: number) => (s || '').replace(/[<>{}\[\]\\]/g, '').trim().slice(0, n)
  const place = clean(sp.get('place'), 80), state = clean(sp.get('state'), 60), country = clean(sp.get('country'), 60) || 'India'
  if (place.length < 2) return NextResponse.json({ error: 'Enter the town or village' }, { status: 400 })
  if (country === 'India' && state && !INDIA_STATES.includes(state)) return NextResponse.json({ error: 'Pick a state from the list' }, { status: 400 })
  const key = `${place}|${state}|${country}`.toLowerCase()
  const hit = cache.get(key)
  if (hit && Date.now() - hit.at < TTL) return NextResponse.json(hit.v)
  const done = (v: any) => { cache.set(key, { at: Date.now(), v }); return NextResponse.json(v) }
  try {
    const c = findCity(place)
    if (c && country === 'India' && (!state || !c.state || c.state === state)) return done({ lat: c.lat, lng: c.lng, label: c.name, approx: false })
    if (country === 'India' && state) {          // a town that already has temples on the site: use where those temples are
      try {
        await connectDB()
        const esc = place.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        const t = await (Temple as any).find({ city: new RegExp(`^${esc}$`, 'i'), state, lat: { $ne: null }, lng: { $ne: null } }).select('lat lng').limit(25).lean()
        if (t.length) return done({ lat: t.reduce((a: number, x: any) => a + x.lat, 0) / t.length, lng: t.reduce((a: number, x: any) => a + x.lng, 0) / t.length, label: `${place}, ${state}`, approx: false })
      } catch { /* database unavailable: carry on to the map lookup */ }
    }
    const cc = country === 'India' ? 'in' : undefined
    const exact = await nominatim([place, state, country].filter(Boolean).join(', '), cc)
    if (exact) return done({ ...exact, approx: false })
    const bare = await nominatim([place, country].join(', '), cc)       // spelling or state mismatch: try without the state
    if (bare) return done({ ...bare, approx: false, note: 'state' })
    const centre = state ? await nominatim([state, country].join(', '), cc) : null   // last resort: middle of the state
    if (centre) return done({ ...centre, approx: true })
    return NextResponse.json({ error: 'Could not find that place' }, { status: 404 })
  } catch {
    return NextResponse.json({ error: 'The place lookup is busy. Please try again.' }, { status: 503 })
  }
}
