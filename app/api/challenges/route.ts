import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { KarmaEvent } from '@/models/Karma'
import { ChallengeEntry } from '@/models/ChallengeEntry'
import { sessionUser } from '@/lib/shop/server'
import { grantKarma, isMember } from '@/lib/membershipServer'
import { CHALLENGES, challengeState, stepProgress } from '@/lib/challenges'
import { istDay } from '@/lib/karma'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'

// GET: every challenge with its state; for a signed-in pilgrim also joined/progress, and any finished reward is paid here.
export async function GET() {
  const today = istDay()
  const u = await sessionUser()
  const base = CHALLENGES.map(c => ({ ...c, state: challengeState(c, today) }))
  if (!u) return NextResponse.json({ today, challenges: base.map(c => ({ ...c, joined: false, steps: c.steps.map(s => ({ ...s, done: 0 })) })) })
  await connectDB()
  const [entries, member] = await Promise.all([ChallengeEntry.find({ email: u.email }).lean(), isMember(u.email)])
  const joined = new Map<string, any>(entries.map((e: any) => [e.challenge, e]))
  const first = CHALLENGES.reduce((a, c) => (c.start < a ? c.start : a), '9999'), last = CHALLENGES.reduce((a, c) => (c.end > a ? c.end : a), '0000')
  const events = await KarmaEvent.find({ user_email: u.email, day: { $gte: first, $lte: last } }).select('action day').lean()
  const out = []
  for (const c of base) {
    const steps = stepProgress(c, events)
    const complete = steps.every(s => s.done >= s.count)
    const e = joined.get(c.slug)
    let rewarded = e?.reward || 0
    if (e && complete && !e.completed_at) {
      const reward = c.reward * (member ? 2 : 1)
      const got = await grantKarma(u.email, 'challenge', c.slug, reward, `Completed: ${c.title}`)
      rewarded = got || reward
      await ChallengeEntry.updateOne({ _id: e._id }, { $set: { completed_at: new Date(), reward: rewarded } })
    }
    out.push({ ...c, joined: !!e, complete, rewarded, steps })
  }
  return NextResponse.json({ today, member, challenges: out })
}

// POST {slug}: join a challenge that is live or coming up.
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const { slug } = await req.json().catch(() => ({}))
  const c = CHALLENGES.find(x => x.slug === slug)
  if (!c) return NextResponse.json({ error: t('Not found') }, { status: 404 })
  if (challengeState(c, istDay()) === 'ended') return NextResponse.json({ error: t('This challenge has ended.') }, { status: 400 })
  await connectDB()
  await ChallengeEntry.updateOne({ email: u.email, challenge: c.slug }, { $setOnInsert: { email: u.email, challenge: c.slug } }, { upsert: true })
  return NextResponse.json({ ok: true })
}
