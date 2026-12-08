// Server-side membership, referral and challenge helpers. Never throws from the checks used by other API routes.
import connectDB from '@/lib/mongodb/connect'
import { Membership } from '@/models/Membership'
import { KarmaEvent } from '@/models/Karma'
import { AIUsageLog } from '@/models'
import { istDay, KARMA_ACTIONS, type KarmaAction } from '@/lib/karma'
import { razorpayKeys } from '@/lib/shop/server'
import { FREE_AI_PLANS_PER_MONTH, MEMBER_AI_PLANS_PER_MONTH, FREE_FESTIVAL_REMINDERS, MEMBERSHIP_DAYS } from '@/lib/membership'

/**
 * Member-only limits apply only once membership is on sale (Razorpay keys set), or when MEMBERSHIP_GATING=on.
 * Until then every signed-in pilgrim gets everything, so nobody is asked to pay for something they cannot buy.
 */
export const gatingOn = () => process.env.MEMBERSHIP_GATING === 'on' || (!!razorpayKeys() && process.env.MEMBERSHIP_GATING !== 'off')

export async function getMembership(email?: string | null) {
  if (!email) return null
  try {
    await connectDB()
    const m = await Membership.findOne({ email: email.toLowerCase() }).lean()
    if (!m) return null
    return { ...m, active: new Date(m.expires_at).getTime() > Date.now() }
  } catch { return null }
}
export const isMember = async (email?: string | null) => !!(await getMembership(email))?.active

/** Is this perk open to this person right now? Members always; everyone while gating is off. */
export async function hasPerk(email?: string | null) {
  if (!gatingOn()) return true
  return isMember(email)
}

const monthStart = () => { const d = new Date(Date.now() + 330 * 60e3); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) - 330 * 60e3) }

/** AI yatra plans: free accounts get a few a month, members a fair-use allowance. */
export async function aiPlanAllowance(email?: string | null) {
  const member = await isMember(email)
  const limit = member ? MEMBER_AI_PLANS_PER_MONTH : gatingOn() ? FREE_AI_PLANS_PER_MONTH : MEMBER_AI_PLANS_PER_MONTH
  if (!email) return { ok: false, used: 0, limit, member }
  try {
    await connectDB()
    const used = await (AIUsageLog as any).countDocuments({ user_email: email, feature: 'planner', success: true, createdAt: { $gte: monthStart() } })
    return { ok: used < limit, used, limit, member }
  } catch { return { ok: true, used: 0, limit, member } }
}
export async function reminderAllowance(email?: string | null) {
  return (await hasPerk(email)) ? Infinity : FREE_FESTIVAL_REMINDERS
}

/** Add days of membership (extends an active one, or starts today). */
export async function grantMembership(email: string, opts: { days?: number; source: 'purchase' | 'gift' | 'referral' | 'admin'; orderId?: string; paidPaise?: number; note?: string; details?: { name?: string; phone?: string; city?: string; state?: string } }) {
  await connectDB()
  email = email.toLowerCase()
  const days = opts.days ?? MEMBERSHIP_DAYS
  const m = await Membership.findOne({ email })
  const now = Date.now()
  const from = m && new Date(m.expires_at).getTime() > now ? new Date(m.expires_at) : new Date(now)
  const to = new Date(from.getTime() + days * 864e5)
  const period = { from, to, source: opts.source, order_id: opts.orderId || '', paid_paise: opts.paidPaise || 0, note: opts.note || '' }
  const d = opts.details || {}
  if (!m) {
    return Membership.create({ email, since: new Date(now), expires_at: to, periods: [period], total_paid_paise: opts.paidPaise || 0, follow_up: 'due',
      name: d.name || '', phone: d.phone || '', city: d.city || '', state: d.state || '' })
  }
  m.expires_at = to
  m.periods.push(period)
  m.total_paid_paise = (m.total_paid_paise || 0) + (opts.paidPaise || 0)
  if (opts.source === 'purchase' || opts.source === 'gift') m.follow_up = m.follow_up === 'due' || m.follow_up === 'contacted' || m.follow_up === 'lapsed' ? 'renewed' : m.follow_up
  for (const k of ['name', 'phone', 'city', 'state'] as const) if (d[k]) (m as any)[k] = d[k]
  await m.save()
  return m
}

/** Give points outside the daily cap (referrals, challenge rewards). Once per (person, action, ref). */
export async function grantKarma(email: string, action: KarmaAction, ref: string, points?: number, label?: string) {
  try {
    await connectDB()
    const def = KARMA_ACTIONS[action]
    await KarmaEvent.create({ user_email: email.toLowerCase(), action, ref: String(ref).slice(0, 120), points: points ?? def.points, label: label || def.label, day: istDay() })
    return points ?? def.points
  } catch (e: any) { return 0 }   // duplicate = already given
}
