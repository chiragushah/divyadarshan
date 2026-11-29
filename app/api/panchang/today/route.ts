import { NextRequest, NextResponse } from 'next/server'
import { computePanchang, hinduToday, fmtTime, fmtEnd, tithiLabel } from '@/lib/panchang/engine'
import { buildPlan, bestSlots } from '@/lib/panchang/plan'
import { resolveCity } from '@/components/panchang/panchangUi'

export const dynamic = 'force-dynamic'

// Small public summary of today's panchang for the landing page. No personal data.
export async function GET(req: NextRequest) {
  try {
    const loc = resolveCity(req.nextUrl.searchParams.get('city'))
    const { y, m, d } = hinduToday(loc)
    const p = computePanchang(y, m, d, loc)
    const tl = tithiLabel(p.tithiAtSunrise)
    const best = bestSlots(buildPlan(p), 1)[0]
    const res = NextResponse.json({
      city: loc.name,
      date: new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }),
      month: p.lunar.masaAmanta,
      paksha: tl.paksha,
      tithi: `${tl.name} till ${fmtEnd(p.tithis[0].end, p.dateKey)}`,
      nakshatra: `${p.nakshatras[0].name} till ${fmtEnd(p.nakshatras[0].end, p.dateKey)}`,
      sunrise: fmtTime(p.sunrise),
      sunset: fmtTime(p.sunset),
      abhijit: p.varaIndex === 3 ? null : `${fmtTime(p.abhijit.start)} – ${fmtTime(p.abhijit.end)}`,
      rahu: `${fmtTime(p.rahuKaal.start)} – ${fmtTime(p.rahuKaal.end)}`,
      best: best ? `${fmtTime(best.start)} – ${fmtEnd(best.end, p.dateKey)} (${best.hora} hora)` : null,
      flags: p.flags,
    })
    res.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600')
    return res
  } catch {
    return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  }
}
