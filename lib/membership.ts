// DivyaDarshanam membership: ₹499 a year. Sign-up stays free; members get the extras below.
// Shared by the server and the browser, so no database or secrets here.

export const MEMBERSHIP_PRICE_PAISE = 49900          // ₹499 for 12 months
export const MEMBERSHIP_DAYS = 365
export const MEMBERSHIP_MAX_POINTS_PCT = 20           // karma points can pay up to 20% (100 points = ₹10, as in the store)
export const MEMBERSHIP_MIN_POINTS = 100
export const RENEW_WINDOW_DAYS = 30                   // "expiring soon" on the renewals board and in reminders

// Free accounts get these allowances each calendar month; members have no limit (fair use below).
export const FREE_AI_PLANS_PER_MONTH = 3
export const MEMBER_AI_PLANS_PER_MONTH = 60           // fair use, to stop abuse of the AI providers
export const FREE_FESTIVAL_REMINDERS = 3

/** What a member gets. Keys are used by the API checks and by the comparison table. */
export const PERKS = [
  { key: 'ai_planner',  free: '3 AI yatra plans a month',           member: 'Unlimited AI yatra plans' },
  { key: 'personal',    free: '—',                                   member: 'Personal panchang: your Tarabalam and Chandrabalam every day' },
  { key: 'reminders',   free: 'Email reminders for 3 festivals',    member: 'Email reminders for every festival you choose' },
  { key: 'export',      free: '—',                                   member: 'Download yatra plans as PDF or Word' },
  { key: 'live_prices', free: '—',                                   member: 'Live travel prices in the budget calculator' },
  { key: 'challenges',  free: 'Festival challenge rewards',          member: 'Double rewards in festival challenges' },
] as const
export type PerkKey = typeof PERKS[number]['key']

/** Points that can be used on one membership purchase. */
export function maxMembershipPoints(balance: number) {
  const capByPrice = Math.floor((MEMBERSHIP_PRICE_PAISE * MEMBERSHIP_MAX_POINTS_PCT) / 100 / 10)   // 10 paise per point
  const p = Math.min(balance, capByPrice)
  return p >= MEMBERSHIP_MIN_POINTS ? p : 0
}
export const FOLLOW_UP_STAGES = ['due', 'contacted', 'renewed', 'lapsed'] as const
export type FollowUp = typeof FOLLOW_UP_STAGES[number]
export const FOLLOW_UP_LABEL: Record<FollowUp, string> = { due: 'Expiring soon', contacted: 'Contacted', renewed: 'Renewed', lapsed: 'Lapsed' }

// Referrals: the inviter earns points for up to this many friends a month (more friends still count, without points).
export const MONTHLY_REWARDED = 10
