// Festival challenges: short, dated goals built on the karma actions people already do on the site.
// Progress is counted from karma events inside the window (IST dates, inclusive). Members get double rewards.
import type { KarmaAction } from '@/lib/karma'

export interface ChallengeStep { action: KarmaAction; count: number; unit: 'days' | 'times'; weekday?: number; label: string }
export interface Challenge {
  slug: string; title: string; festival?: string; start: string; end: string
  blurb: string; steps: ChallengeStep[]; reward: number
}

export const CHALLENGES: Challenge[] = [
  { slug: 'gita-jayanti-2026', title: 'Gita Jayanti week', festival: 'gita-jayanti', start: '2026-12-14', end: '2026-12-20', reward: 75,
    blurb: 'Read the Gita Jayanti guide and keep the panchang habit through the week of the Gita’s birthday.',
    steps: [
      { action: 'festival_read', count: 1, unit: 'times', label: 'Read a festival guide' },
      { action: 'panchang_daily', count: 5, unit: 'days', label: 'Check the panchang on 5 days' },
    ] },
  { slug: 'margazhi-2026', title: 'Margazhi mornings', festival: 'vaikuntha-ekadashi', start: '2026-12-16', end: '2027-01-14', reward: 150,
    blurb: 'The month of early-morning worship. Check the panchang on 21 of its 30 days.',
    steps: [{ action: 'panchang_daily', count: 21, unit: 'days', label: 'Check the panchang on 21 days' }] },
  { slug: 'sankranti-2027', title: 'Sankranti sweetness', festival: 'makar-sankranti', start: '2027-01-10', end: '2027-01-17', reward: 75,
    blurb: 'Make a Sankranti prasad at home and read up on the harvest festivals.',
    steps: [
      { action: 'recipe_cooked', count: 1, unit: 'times', label: 'Make a prasad recipe' },
      { action: 'festival_read', count: 2, unit: 'times', label: 'Read 2 festival guides' },
    ] },
  { slug: 'shivaratri-2027', title: 'Maha Shivaratri week', festival: 'maha-shivaratri', start: '2027-03-01', end: '2027-03-08', reward: 100,
    blurb: 'Check the panchang through Shivaratri week and visit a temple.',
    steps: [
      { action: 'panchang_daily', count: 5, unit: 'days', label: 'Check the panchang on 5 days' },
      { action: 'temple_visit', count: 1, unit: 'times', label: 'Mark a temple visit' },
    ] },
  { slug: 'chaitra-navratri-2027', title: 'Chaitra Navratri: nine days', festival: 'chaitra-navratri', start: '2027-04-07', end: '2027-04-15', reward: 200,
    blurb: 'Check the panchang on all nine days of Chaitra Navratri.',
    steps: [{ action: 'panchang_daily', count: 9, unit: 'days', label: 'Check the panchang on all 9 days' }] },
  { slug: 'shravan-somvar-2027', title: 'Shravan Mondays', festival: 'kanwar-yatra', start: '2027-07-19', end: '2027-08-17', reward: 150,
    blurb: 'Keep the Shravan Monday practice: check the panchang on every Monday of the month.',
    steps: [{ action: 'panchang_daily', count: 4, unit: 'days', weekday: 1, label: 'Check the panchang on 4 Mondays' }] },
  { slug: 'sharad-navratri-2027', title: 'Navratri: nine nights', festival: 'navaratri-durga-puja', start: '2027-09-30', end: '2027-10-08', reward: 200,
    blurb: 'Check the panchang on all nine days of Navratri.',
    steps: [{ action: 'panchang_daily', count: 9, unit: 'days', label: 'Check the panchang on all 9 days' }] },
  { slug: 'diwali-2027', title: 'Diwali prasad', festival: 'diwali', start: '2027-10-25', end: '2027-11-01', reward: 100,
    blurb: 'Cook two Diwali prasads at home and read two festival guides.',
    steps: [
      { action: 'recipe_cooked', count: 2, unit: 'times', label: 'Make 2 prasad recipes' },
      { action: 'festival_read', count: 2, unit: 'times', label: 'Read 2 festival guides' },
    ] },
]

export const challengeState = (c: Challenge, today: string) => (today < c.start ? 'upcoming' : today > c.end ? 'ended' : 'live') as 'upcoming' | 'live' | 'ended'

/** Progress on each step from karma events [{action, day}] inside the window. */
export function stepProgress(c: Challenge, events: { action: string; day: string }[]) {
  return c.steps.map(s => {
    const inWin = events.filter(e => e.action === s.action && e.day >= c.start && e.day <= c.end && (s.weekday == null || new Date(e.day + 'T12:00:00Z').getUTCDay() === s.weekday))
    const n = s.unit === 'days' ? new Set(inWin.map(e => e.day)).size : inWin.length
    return { ...s, done: Math.min(n, s.count) }
  })
}
