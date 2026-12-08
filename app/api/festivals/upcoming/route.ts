import { NextRequest, NextResponse } from 'next/server'
import { FESTIVALS } from '@/lib/data/festivals'
import { nextOccurrence } from '@/lib/festivalDates'
import { festivalL } from '@/lib/i18n/content'
import { getLang } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// Upcoming festival dates (next 12 months), used by the AI planner's "travel around a festival" option.
export async function GET(req: NextRequest) {
  const lang = getLang()
  const limit = Math.min(40, Number(req.nextUrl.searchParams.get('limit')) || 24)
  const rows = FESTIVALS.map(f => ({ f, n: nextOccurrence(f) }))
    .filter(r => r.n && r.n.daysAway >= 0 && r.n.daysAway <= 366)
    .sort((a, b) => a.n!.daysAway - b.n!.daysAway)
    .slice(0, limit)
    .map(({ f, n }) => ({ slug: f.slug, label: festivalL(f, lang).name, english: f.name, date: iso(n!.date), approx: n!.approx }))
  return NextResponse.json({ dates: rows }, { headers: { 'Cache-Control': 'private, max-age=3600' } })
}
