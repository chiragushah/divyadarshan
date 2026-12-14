// Karma Points: a gentle way to track your own practice on DivyaDarshanam.
// It is not a measure of anyone's devotion, and points are private to each person.

export type KarmaAction =
  | 'panchang_daily' | 'streak_7' | 'streak_30'
  | 'festival_read' | 'recipe_cooked'
  | 'temple_visit' | 'temple_verify' | 'temple_review'
  | 'journal_entry' | 'sankalp' | 'whatsapp_join'
  | 'shop_purchase' | 'shop_redeem' | 'shop_refund'
  | 'referral_join' | 'referral_welcome' | 'referral_member' | 'challenge' | 'membership_redeem'

interface ActionDef { points: number; label: string; how: string; client?: boolean; minSeconds?: number }

export const KARMA_ACTIONS: Record<KarmaAction, ActionDef> = {
  panchang_daily: { points: 5,  label: 'Checked today’s panchang',        how: 'Spend about 30 seconds reading the Panchang page, once a day', client: true, minSeconds: 30 },
  streak_7:       { points: 25, label: '7-day panchang streak',          how: 'Check the panchang 7 days in a row' },
  streak_30:      { points: 100,label: '30-day panchang streak',         how: 'Check the panchang 30 days in a row' },
  festival_read:  { points: 3,  label: 'Read a festival guide',          how: 'Read a festival guide for about a minute (once per festival)', client: true, minSeconds: 60 },
  recipe_cooked:  { points: 10, label: 'Made a prasad recipe',           how: 'Tap “I made this” on a prasad recipe',            client: true },
  temple_visit:   { points: 25, label: 'Marked a temple visit',          how: 'Mark a temple as visited (once per temple)' },
  temple_verify:  { points: 5,  label: 'Checked a temple’s details',     how: 'Confirm a temple’s timings and facilities after a visit' },
  temple_review:  { points: 15, label: 'Wrote a temple review',          how: 'Write a review of a temple you visited' },
  journal_entry:  { points: 10, label: 'Wrote in the yatra journal',     how: 'Add an entry to your yatra journal' },
  sankalp:        { points: 20, label: 'Took a sankalp',                 how: 'Write a sankalp on the Manifest page' },
  whatsapp_join:  { points: 10, label: 'Joined WhatsApp muhurat messages', how: 'Turn on muhurat messages on WhatsApp' },
  // Pooja Store. Points for a purchase vary with the order (1 per ₹10); redeem/refund move points, they are not earnings.
  shop_purchase:  { points: 0,  label: 'Bought from the Pooja Store',    how: 'Earn 1 point for every ₹10 you spend in the Pooja Store' },
  shop_redeem:    { points: 0,  label: 'Used points in the Pooja Store',  how: '' },
  shop_refund:    { points: 0,  label: 'Points returned from an order',   how: '' },
  // Referrals and challenges are given outside the daily cap (see grantKarma in lib/membershipServer.ts).
  referral_join:    { points: 100, label: 'A friend joined with your invite', how: 'Invite a friend; earn 100 points when they join (up to 10 friends a month)' },
  referral_welcome: { points: 50,  label: 'Welcome gift for joining by invite', how: '' },
  referral_member:  { points: 300, label: 'A friend you invited became a member', how: '' },
  challenge:        { points: 0,   label: 'Completed a festival challenge',    how: 'Finish a festival challenge for bonus points' },
  membership_redeem:{ points: 0,   label: 'Used points for membership',         how: '' },
}

/** Actions that are not earnings: they do not count toward levels or the daily cap. */
export const NOT_EARNING: KarmaAction[] = ['shop_redeem', 'shop_refund', 'membership_redeem']

export const DAILY_CAP = 150   // most points one person can earn in a day

export interface Level { name: string; min: number; note: string }
export const LEVELS: Level[] = [
  { name: 'Yatri',      min: 0,    note: 'Every journey starts with a first step.' },
  { name: 'Shraddhalu', min: 100,  note: 'Your practice is becoming a habit.' },
  { name: 'Sadhak',     min: 300,  note: 'Steady practice, day after day.' },
  { name: 'Bhakta',     min: 750,  note: 'Deeply engaged with temples and traditions.' },
  { name: 'Seva Ratna', min: 1500, note: 'You help other pilgrims as much as yourself.' },
]

export function levelFor(points: number) {
  let i = 0
  for (let k = 0; k < LEVELS.length; k++) if (points >= LEVELS[k].min) i = k
  const next = LEVELS[i + 1] ?? null
  const progress = next ? (points - LEVELS[i].min) / (next.min - LEVELS[i].min) : 1
  return { level: LEVELS[i], next, progress: Math.max(0, Math.min(1, progress)), toNext: next ? next.min - points : 0 }
}

export const istDay = (d = new Date()) => new Date(d.getTime() + 330 * 60e3).toISOString().slice(0, 10)
