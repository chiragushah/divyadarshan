// Server-side awarding. Safe to call from any API route: it never throws and never double-counts.
import connectDB from '@/lib/mongodb/connect'
import { KarmaEvent } from '@/models/Karma'
import { KARMA_ACTIONS, DAILY_CAP, istDay, NOT_EARNING, type KarmaAction } from '@/lib/karma'

export interface AwardResult { awarded: number; label?: string; bonus?: { points: number; label: string } }

const addDays = (day: string, n: number) => new Date(Date.parse(day + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10)

/** Consecutive days (ending today) on which the person checked the panchang. */
export async function panchangStreak(email: string): Promise<number> {
  const days: string[] = (await KarmaEvent.find({ user_email: email, action: 'panchang_daily' }).sort({ day: -1 }).limit(400).select('day').lean()).map((e: any) => e.day)
  const have = new Set(days)
  let d = istDay(), n = 0
  if (!have.has(d)) d = addDays(d, -1)          // today not checked yet: count up to yesterday
  while (have.has(d)) { n++; d = addDays(d, -1) }
  return n
}

export async function awardKarma(email: string | null | undefined, action: KarmaAction, ref: string): Promise<AwardResult> {
  try {
    if (!email) return { awarded: 0 }
    const def = KARMA_ACTIONS[action]
    if (!def) return { awarded: 0 }
    email = email.toLowerCase()
    await connectDB()
    const day = istDay()
    const today = await KarmaEvent.aggregate([{ $match: { user_email: email, day, points: { $gt: 0 }, action: { $nin: [...NOT_EARNING, 'shop_purchase'] } } }, { $group: { _id: null, p: { $sum: '$points' } } }])
    const used = today[0]?.p ?? 0
    const points = Math.min(def.points, Math.max(0, DAILY_CAP - used))
    if (points <= 0) return { awarded: 0 }
    try {
      await KarmaEvent.create({ user_email: email, action, ref: String(ref).slice(0, 120), points, label: def.label, day })
    } catch (e: any) {
      if (e?.code === 11000) return { awarded: 0 }   // already earned for this
      throw e
    }
    const out: AwardResult = { awarded: points, label: def.label }
    if (action === 'panchang_daily') {
      const streak = await panchangStreak(email)
      for (const [len, key] of [[7, 'streak_7'], [30, 'streak_30']] as const) {
        if (streak > 0 && streak % len === 0) {
          const b = KARMA_ACTIONS[key]
          try {
            await KarmaEvent.create({ user_email: email, action: key, ref: day, points: b.points, label: b.label, day })
            out.bonus = { points: b.points, label: b.label }
          } catch { /* already given */ }
        }
      }
    }
    return out
  } catch (e) {
    console.error('karma award failed', e)
    return { awarded: 0 }
  }
}
