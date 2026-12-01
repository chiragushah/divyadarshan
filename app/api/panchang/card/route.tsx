import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'
import { computePanchang, parseDateKey, hinduToday, fmtTime, fmtEnd, tithiLabel } from '@/lib/panchang/engine'
import { buildPlan, bestSlots } from '@/lib/panchang/plan'
import { resolveCity } from '@/components/panchang/panchangUi'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Shareable day card (1080x1350, portrait: fits a WhatsApp status / group post).
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  const loc = resolveCity(sp.get('city'))
  const parsed = parseDateKey(sp.get('date')) ?? hinduToday(loc)
  const p = computePanchang(parsed.y, parsed.m, parsed.d, loc)
  const tl = tithiLabel(p.tithiAtSunrise)
  const best = bestSlots(buildPlan(p), 3, p)
  const long = new Date(Date.UTC(parsed.y, parsed.m - 1, parsed.d, 12)).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

  const CREAM = '#FFF6E5', GOLD = '#F2B84B', INK = '#3A0D0D'
  const row = (label: string, value: string, tone: string) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid rgba(58,13,13,0.12)' }}>
      <div style={{ display: 'flex', fontSize: 28, color: tone, fontWeight: 700 }}>{label}</div>
      <div style={{ display: 'flex', fontSize: 30, color: INK, fontWeight: 600 }}>{value}</div>
    </div>
  )

  return new ImageResponse(
    (
      <div style={{ width: 1080, height: 1350, display: 'flex', flexDirection: 'column', background: 'linear-gradient(160deg, #5C1010 0%, #8B1A1A 45%, #C0570A 100%)', color: CREAM, padding: 56, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 30, letterSpacing: 6, color: GOLD, fontWeight: 700 }}>DIVYADARSHANAM</div>
          <div style={{ display: 'flex', fontSize: 28, color: 'rgba(255,246,229,0.85)' }}>{loc.name}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 40 }}>
          <div style={{ display: 'flex', fontSize: 30, color: 'rgba(255,246,229,0.85)' }}>Panchang</div>
          <div style={{ display: 'flex', fontSize: 66, fontWeight: 700, lineHeight: 1.1, marginTop: 6 }}>{long}</div>
          <div style={{ display: 'flex', fontSize: 34, color: GOLD, marginTop: 14 }}>{p.lunar.masaAmanta} · {tl.paksha} paksha {tl.name}</div>
          {p.flags.length > 0 && <div style={{ display: 'flex', fontSize: 30, marginTop: 12, color: CREAM, fontWeight: 700 }}>{p.flags.join(' · ')}</div>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', background: CREAM, color: INK, borderRadius: 28, padding: '14px 36px', marginTop: 36 }}>
          {row('Tithi', `${tl.name} until ${fmtEnd(p.tithis[0].end, p.dateKey)}`, '#8B1A1A')}
          {row('Nakshatra', `${p.nakshatras[0].name} until ${fmtEnd(p.nakshatras[0].end, p.dateKey)}`, '#8B1A1A')}
          {row('Yoga · Karana', `${p.yogas[0].name} · ${p.karanas[0].name}`, '#8B1A1A')}
          {row('Sunrise · Sunset', `${fmtTime(p.sunrise)} · ${fmtTime(p.sunset)}`, '#8B1A1A')}
        </div>

        <div style={{ display: 'flex', gap: 24, marginTop: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, background: 'rgba(46,125,50,0.95)', borderRadius: 28, padding: '24px 30px' }}>
            <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#D7F5D9' }}>Abhijit Muhurat</div>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, marginTop: 8 }}>{fmtTime(p.abhijit.start)} – {fmtTime(p.abhijit.end)}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, background: 'rgba(30,0,0,0.55)', border: '2px solid rgba(255,246,229,0.35)', borderRadius: 28, padding: '24px 30px' }}>
            <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#FFB4A8' }}>Rahu Kaal, avoid</div>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, marginTop: 8 }}>{fmtTime(p.rahuKaal.start)} – {fmtTime(p.rahuKaal.end)}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 32 }}>
          <div style={{ display: 'flex', fontSize: 30, color: GOLD, fontWeight: 700, marginBottom: 8 }}>Best slots today</div>
          {best.map(b => (
            <div key={b.start} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,246,229,0.22)', fontSize: 30 }}>
              <div style={{ display: 'flex', fontWeight: 700 }}>{fmtTime(b.start)} – {fmtEnd(b.end, p.dateKey)}</div>
              <div style={{ display: 'flex', color: 'rgba(255,246,229,0.9)' }}>{b.hora} hora · {b.choghadiya}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', marginTop: 'auto', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, color: 'rgba(255,246,229,0.85)' }}>
          <div style={{ display: 'flex' }}>Hour-by-hour guide for every day</div>
          <div style={{ display: 'flex', color: GOLD, fontWeight: 700 }}>divyadarshanam.org/panchang</div>
        </div>
      </div>
    ),
    { width: 1080, height: 1350 },
  )
}
