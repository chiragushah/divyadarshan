import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { PartnerClick, PartnerDeal } from '@/models/Partner'
import { partnerById, withTracking, SOURCES } from '@/lib/partners'
import { istDay } from '@/lib/karma'

export const dynamic = 'force-dynamic'

// Records the click, adds affiliate tracking when the partnership is live, and sends the user on.
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const p = partnerById(params.id)
  if (!p) return NextResponse.redirect(new URL('/', req.url))
  const sp = req.nextUrl.searchParams
  const clip = (k: string) => (sp.get(k) || '').slice(0, 80) || undefined
  const ctx = { from: clip('from'), to: clip('to'), q: clip('q') }
  let target = p.url(ctx)
  let amazonTag = p.id === 'amazon' ? process.env.NEXT_PUBLIC_AMAZON_TAG : undefined
  try {
    await connectDB()
    const deal = await PartnerDeal.findOne({ partner: p.id, stage: 'live' }).lean()
    const tracked = withTracking(target, deal)
    const isTracked = tracked !== target || !!amazonTag
    target = amazonTag && tracked === target ? withTracking(target, { url_param: `tag=${amazonTag}` }) : tracked
    const s = await getServerSession(authOptions).catch(() => null)
    const src = (SOURCES as readonly string[]).includes(sp.get('src') || '') ? sp.get('src')! : 'other'
    await PartnerClick.create({ partner: p.id, cat: p.cat, src, to: ctx.to, q: ctx.q, email: s?.user?.email || undefined, day: istDay(), tracked: isTracked })
  } catch { /* never block the user on tracking */ }
  const res = NextResponse.redirect(target, 302)
  res.headers.set('Cache-Control', 'no-store')
  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return res
}
