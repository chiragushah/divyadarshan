import { NextRequest, NextResponse } from 'next/server'
import { computePanchang, hinduToday, fmtTime, fmtEnd, tithiLabel } from '@/lib/panchang/engine'
import { buildPlan, bestSlots, abhijitClear } from '@/lib/panchang/plan'
import { resolveCity, hiTime } from '@/components/panchang/panchangUi'
import { getLang } from '@/lib/i18n/server'
import { makeT } from '@/lib/i18n'

export const dynamic = 'force-dynamic'

// Small public summary of today's panchang for the landing page. No personal data.
export async function GET(req: NextRequest) {
  try {
    const loc = resolveCity(req.nextUrl.searchParams.get('city'))
    const { y, m, d } = hinduToday(loc)
    const p = computePanchang(y, m, d, loc)
    const tl = tithiLabel(p.tithiAtSunrise)
    const best = bestSlots(buildPlan(p), 1, p)[0]
    // Hindi readers get names and times in Hindi; month, paksha, city and flags are translated by the page.
    // ?l= in the address keeps cached copies per language; the cookie is the fallback.
    const lp = req.nextUrl.searchParams.get('l')
    const lang = lp === 'hi' || lp === 'en' ? lp : getLang(), t = makeT(lang)
    const tm = (s: string) => (lang === 'hi' ? hiTime(s) : s)
    const till = (name: string, end: string) => lang === 'hi' ? `${name} ${tm(end)} तक` : `${name} till ${end}`
    const res = NextResponse.json({
      city: loc.name,
      date: new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }),
      month: p.lunar.masaAmanta,
      paksha: tl.paksha,
      tithi: till(t(tl.name), fmtEnd(p.tithis[0].end, p.dateKey)),
      nakshatra: till(t(p.nakshatras[0].name), fmtEnd(p.nakshatras[0].end, p.dateKey)),
      sunrise: tm(fmtTime(p.sunrise)),
      sunset: tm(fmtTime(p.sunset)),
      abhijit: (a => (a ? `${tm(fmtTime(a.start))} – ${tm(fmtTime(a.end))}` : null))(abhijitClear(p)),
      rahu: `${tm(fmtTime(p.rahuKaal.start))} – ${tm(fmtTime(p.rahuKaal.end))}`,
      best: best ? `${tm(fmtTime(best.start))} – ${tm(fmtEnd(best.end, p.dateKey))} (${t('{h} hora', { h: t(best.hora) })})` : null,
      flags: p.flags,
    })
    res.headers.set('Cache-Control', lp ? 'public, s-maxage=300, stale-while-revalidate=600' : 'private, max-age=300')
    return res
  } catch {
    return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  }
}
