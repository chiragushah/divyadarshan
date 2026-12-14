import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { KarmaEvent } from '@/models/Karma'
import { KARMA_ACTIONS, levelFor, istDay, NOT_EARNING, type KarmaAction } from '@/lib/karma'
import { releaseStaleReservations } from '@/lib/shop/server'
import { awardKarma, panchangStreak } from '@/lib/karmaServer'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const me = async () => (await getServerSession(authOptions))?.user?.email?.toLowerCase() || null

// Your own karma: total, level, streak, this week by day, breakdown and recent activity.
export async function GET() {
  const email = await me()
  if (!email) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  try {
    await connectDB()
    await releaseStaleReservations(email)
    const [earnedAgg, agg, byAction, recent, streak] = await Promise.all([
      KarmaEvent.aggregate([{ $match: { user_email: email, points: { $gt: 0 }, action: { $nin: NOT_EARNING } } }, { $group: { _id: null, total: { $sum: '$points' } } }]),
      KarmaEvent.aggregate([{ $match: { user_email: email } }, { $group: { _id: null, total: { $sum: '$points' } } }]),
      KarmaEvent.aggregate([{ $match: { user_email: email } }, { $group: { _id: '$action', points: { $sum: '$points' }, count: { $sum: 1 } } }, { $sort: { points: -1 } }]),
      KarmaEvent.find({ user_email: email }).sort({ createdAt: -1 }).limit(25).lean(),
      panchangStreak(email),
    ])
    // Levels follow everything earned; the balance is what can still be spent in the Pooja Store.
    const earned = earnedAgg[0]?.total ?? 0
    const total = earned
    const balance = Math.max(0, agg[0]?.total ?? 0)
    const days: string[] = []
    for (let i = 13; i >= 0; i--) days.push(istDay(new Date(Date.now() - i * 864e5)))
    const perDayAgg = await KarmaEvent.aggregate([{ $match: { user_email: email, day: { $in: days }, points: { $gt: 0 }, action: { $nin: NOT_EARNING } } }, { $group: { _id: '$day', points: { $sum: '$points' } } }])
    const perDay = days.map(d => ({ day: d, points: perDayAgg.find((x: any) => x._id === d)?.points ?? 0 }))
    const doneToday = await KarmaEvent.exists({ user_email: email, action: 'panchang_daily', day: istDay() })
    return NextResponse.json({
      total, balance, ...levelFor(earned), streak, doneToday: !!doneToday, perDay,
      byAction: byAction.map((a: any) => ({ action: a._id, label: KARMA_ACTIONS[a._id as KarmaAction]?.label ?? a._id, points: a.points, count: a.count })),
      recent: recent.map((r: any) => ({ label: r.label, points: r.points, at: r.createdAt })),
    })
  } catch {
    return NextResponse.json({ error: getT()('Could not load your karma right now') }, { status: 503 })
  }
}

// Award an action that happens in the browser (only these few can be claimed this way).
export async function POST(req: NextRequest) {
  const email = await me()
  if (!email) return NextResponse.json({ awarded: 0 })
  const b = await req.json().catch(() => ({}))
  const action = b.action as KarmaAction
  if (!KARMA_ACTIONS[action]?.client) return NextResponse.json({ error: getT()('Not allowed') }, { status: 400 })
  // Reading actions need real time on the page: the browser reports active seconds, and we refuse anything shorter.
  const need = KARMA_ACTIONS[action].minSeconds ?? 0
  if (need && !(Number(b.dwell) >= need)) return NextResponse.json({ awarded: 0, error: getT()('Spend a little more time on the page first') })
  let ref = String(b.ref || '').replace(/[^a-z0-9/_-]/gi, '').slice(0, 80)
  if (action === 'panchang_daily') ref = istDay()
  if (!ref) return NextResponse.json({ error: getT()('Missing ref') }, { status: 400 })
  const r = await awardKarma(email, action, ref)
  return NextResponse.json(r)
}
