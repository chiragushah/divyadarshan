import { NextRequest, NextResponse } from 'next/server'
import mongoose from 'mongoose'
import connectDB from '@/lib/mongodb/connect'
import { AdminSession, PageViewLog } from '@/models'
import { KarmaEvent } from '@/models/Karma'
import { MuhuratSubscription } from '@/models/MuhuratSubscription'

export const dynamic = 'force-dynamic'
export const maxDuration = 30

async function verifyAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value
  if (!token) return false
  await connectDB()
  return !!(await (AdminSession as any).findOne({ token, expires_at: { $gt: new Date() } }))
}

// Which part of the product a page belongs to. Order matters: the first match wins.
const FEATURES: [string, string][] = [
  ['Panchang', '^/panchang'],
  ['Prasad recipes', '^/festivals/prasad'],
  ['Festivals', '^/festivals'],
  ['Temple pages', '^/temple/'],
  ['Temple directory', '^/explore'],
  ['Circuits', '^/circuits'],
  ['Yatra planner', '^/plan'],
  ['Packages', '^/packages'],
  ['Sankalp (Manifest)', '^/manifest'],
  ['Kuldevi', '^/kuldevi'],
  ['My Yatra', '^/yatra'],
  ['Karma', '^/karma'],
  ['Profile', '^/profile'],
]
const featureExpr = {
  $switch: {
    branches: FEATURES.map(([name, rx]) => ({ case: { $regexMatch: { input: '$page', regex: rx } }, then: name })),
    default: 'Other',
  },
}
// A person: their email if signed in, otherwise their id ('anonymous' is never counted as a person).
const personExpr = { $cond: [{ $gt: [{ $strLenCP: { $ifNull: ['$user_email', ''] } }, 0] }, { $toLower: '$user_email' }, '$user_id'] }
const IST = '+05:30'

export async function GET(req: NextRequest) {
  if (!(await verifyAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const sp = req.nextUrl.searchParams
  const days = Math.min(180, Math.max(7, parseInt(sp.get('days') || '30') || 30))
  const device = sp.get('device') || 'all'
  const feature = sp.get('feature') || 'all'
  const now = Date.now()
  const since = new Date(now - days * 864e5)
  const db = mongoose.connection.db!

  const base: any[] = [
    { $match: { createdAt: { $gte: new Date(now - Math.max(days, 56) * 864e5) }, ...(device !== 'all' ? { device } : {}) } },
    { $addFields: { feature: featureExpr, person: personExpr, day: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: IST } } } },
    { $match: { person: { $nin: ['anonymous', null, ''] } } },
  ]
  const inPeriod = { $match: { createdAt: { $gte: since } } }
  const featFilter = feature !== 'all' ? [{ $match: { feature } }] : []

  try {
    const [daily, features, dau, wau, mau, deviceSplit, topTemples, topRecipes, topFestivals, activity8w, avgDur] = await Promise.all([
      (PageViewLog as any).aggregate([...base, inPeriod, ...featFilter, { $group: { _id: '$day', views: { $sum: 1 }, people: { $addToSet: '$person' } } }, { $project: { views: 1, active: { $size: '$people' } } }, { $sort: { _id: 1 } }]),
      (PageViewLog as any).aggregate([...base, inPeriod, { $group: { _id: '$feature', views: { $sum: 1 }, people: { $addToSet: '$person' }, secs: { $avg: '$duration_sec' } } }, { $project: { views: 1, users: { $size: '$people' }, secs: 1 } }, { $sort: { users: -1 } }]),
      (PageViewLog as any).aggregate([...base, { $match: { createdAt: { $gte: new Date(now - 864e5) } } }, { $group: { _id: '$person' } }, { $count: 'n' }]),
      (PageViewLog as any).aggregate([...base, { $match: { createdAt: { $gte: new Date(now - 7 * 864e5) } } }, { $group: { _id: '$person' } }, { $count: 'n' }]),
      (PageViewLog as any).aggregate([...base, { $match: { createdAt: { $gte: new Date(now - 30 * 864e5) } } }, { $group: { _id: '$person' } }, { $count: 'n' }]),
      (PageViewLog as any).aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: { $ifNull: ['$device', 'unknown'] }, views: { $sum: 1 } } }]),
      (PageViewLog as any).aggregate([...base, inPeriod, { $match: { page: { $regex: '^/temple/' } } }, { $group: { _id: '$page', views: { $sum: 1 } } }, { $sort: { views: -1 } }, { $limit: 8 }]),
      (PageViewLog as any).aggregate([...base, inPeriod, { $match: { page: { $regex: '^/festivals/prasad/.' } } }, { $group: { _id: '$page', views: { $sum: 1 } } }, { $sort: { views: -1 } }, { $limit: 8 }]),
      (PageViewLog as any).aggregate([...base, inPeriod, { $match: { page: { $regex: '^/festivals/(?!prasad|upcoming)[^/]+$' } } }, { $group: { _id: '$page', views: { $sum: 1 } } }, { $sort: { views: -1 } }, { $limit: 8 }]),
      (PageViewLog as any).aggregate([...base, { $group: { _id: { p: '$person', w: { $dateToString: { format: '%G-W%V', date: '$createdAt', timezone: IST } } } } }]),
      (PageViewLog as any).aggregate([...base, inPeriod, ...featFilter, { $group: { _id: null, s: { $avg: '$duration_sec' } } }]),
    ])

    // Sign-ups
    const users = db.collection('users')
    const [totalUsers, newUsers, signupDaily, signups8w] = await Promise.all([
      users.countDocuments({}),
      users.countDocuments({ createdAt: { $gte: since } }),
      users.aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: IST } }, n: { $sum: 1 } } }]).toArray(),
      users.aggregate([{ $match: { createdAt: { $gte: new Date(now - 56 * 864e5) } } }, { $project: { email: { $toLower: { $ifNull: ['$email', ''] } }, w: { $dateToString: { format: '%G-W%V', date: '$createdAt', timezone: IST } } } }]).toArray(),
    ])

    // Weekly retention: of the people who signed up in week W, how many were active in W+1, W+2, W+3, W+4.
    const activeIn = new Map<string, Set<string>>()
    for (const a of activity8w as any[]) { if (!activeIn.has(a._id.w)) activeIn.set(a._id.w, new Set()); activeIn.get(a._id.w)!.add(a._id.p) }
    const weeks = [...new Set([...activeIn.keys(), ...signups8w.map((u: any) => u.w)])].sort()
    const cohorts = weeks.slice(-6).map(w => {
      const members = signups8w.filter((u: any) => u.w === w && u.email).map((u: any) => u.email)
      const i = weeks.indexOf(w)
      const later = [1, 2, 3, 4].map(k => {
        const wk = weeks[i + k]
        if (!wk) return null
        const act = activeIn.get(wk) ?? new Set()
        return members.length ? Math.round((members.filter(m => act.has(m)).length / members.length) * 100) : null
      })
      return { week: w, size: members.length, retention: later }
    })

    // Fill every day in the period so the chart has no gaps.
    const series: { day: string; active: number; views: number; signups: number }[] = []
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now - i * 864e5 + 330 * 60e3).toISOString().slice(0, 10)
      const a = (daily as any[]).find(x => x._id === d)
      series.push({ day: d, active: a?.active ?? 0, views: a?.views ?? 0, signups: (signupDaily as any[]).find(x => x._id === d)?.n ?? 0 })
    }

    const [karmaTotals, karmaByAction, waSubs] = await Promise.all([
      KarmaEvent.aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: null, points: { $sum: '$points' }, people: { $addToSet: '$user_email' } } }, { $project: { points: 1, people: { $size: '$people' } } }]),
      KarmaEvent.aggregate([{ $match: { createdAt: { $gte: since } } }, { $group: { _id: '$label', n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 10 }]),
      (MuhuratSubscription as any).countDocuments({ active: true }),
    ])

    const D = dau[0]?.n ?? 0, M = mau[0]?.n ?? 0
    return NextResponse.json({
      filters: { days, device, feature, features: FEATURES.map(f => f[0]).concat('Other') },
      kpis: {
        totalUsers, newUsers, dau: D, wau: wau[0]?.n ?? 0, mau: M, stickiness: M ? Math.round((D / M) * 100) : 0,
        views: series.reduce((s, x) => s + x.views, 0), avgSec: Math.round(avgDur[0]?.s ?? 0),
        whatsapp: waSubs, karmaPoints: karmaTotals[0]?.points ?? 0, karmaPeople: karmaTotals[0]?.people ?? 0,
      },
      series,
      features: (features as any[]).map(f => ({ name: f._id, users: f.users, views: f.views, secs: Math.round(f.secs || 0) })),
      devices: (deviceSplit as any[]).map(d => ({ name: d._id, views: d.views })),
      top: {
        temples: (topTemples as any[]).map(t => ({ name: t._id.replace('/temple/', ''), views: t.views })),
        recipes: (topRecipes as any[]).map(t => ({ name: t._id.replace('/festivals/prasad/', ''), views: t.views })),
        festivals: (topFestivals as any[]).map(t => ({ name: t._id.replace('/festivals/', ''), views: t.views })),
      },
      cohorts,
      karma: (karmaByAction as any[]).map(k => ({ name: k._id, n: k.n })),
    })
  } catch (e: any) {
    console.error('growth stats failed', e)
    return NextResponse.json({ error: 'Could not load growth numbers' }, { status: 500 })
  }
}
