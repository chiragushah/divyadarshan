import { NextResponse } from 'next/server'
import { getTempleCount } from '@/lib/siteStats.server'

export async function GET() {
  const temples = await getTempleCount()
  return NextResponse.json({ temples }, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } })
}
