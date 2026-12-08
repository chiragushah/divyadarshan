// Personal panchang: Tarabalam (star strength) and Chandrabalam (Moon strength) for someone's birth star and Moon sign.
import { moonSidereal, NAKSHATRAS, RASHIS } from './engine'

export const TARAS = [
  { name: 'Janma',        good: null,  note: 'Your own star. Fine for routine and prayer; keep big new starts for another day.' },
  { name: 'Sampat',       good: true,  note: 'Wealth and gain. Good for money matters, buying and new work.' },
  { name: 'Vipat',        good: false, note: 'Obstacles. Avoid starting important things; finish what is already moving.' },
  { name: 'Kshema',       good: true,  note: 'Well-being. Good for health, home and family matters.' },
  { name: 'Pratyari',     good: false, note: 'Opposition. Avoid confrontations, contracts and long journeys.' },
  { name: 'Sadhana',      good: true,  note: 'Achievement. Good for effort that needs to succeed: exams, meetings, launches.' },
  { name: 'Naidhana',     good: false, note: 'The weakest star of the cycle. Keep the day quiet; do japa and charity.' },
  { name: 'Mitra',        good: true,  note: 'Friendly. Good for meeting people, partnerships and travel.' },
  { name: 'Parama Mitra', good: true,  note: 'Very friendly. One of the best days of the cycle for any good work.' },
] as const

/** Moon's nakshatra and rashi for a birth moment. `utcOffsetMin` is the birthplace time zone (India = 330). */
export function janmaFromBirth(date: string, time: string, utcOffsetMin = 330): { nak: number; rashi: number } | null {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date), tm = /^(\d{1,2}):(\d{2})$/.exec(time)
  if (!dm || !tm) return null
  const ms = Date.UTC(+dm[1], +dm[2] - 1, +dm[3], +tm[1], +tm[2]) - utcOffsetMin * 60e3
  if (!Number.isFinite(ms) || +dm[1] < 1900 || +dm[1] > 2100) return null
  const lon = moonSidereal(new Date(ms))
  return { nak: Math.floor(lon / (360 / 27)) % 27, rashi: Math.floor(lon / 30) % 12 }
}

/** The rashis a nakshatra falls in (one, or two when it straddles a sign boundary). */
export function rashisForNak(nak: number): number[] {
  const a = nak * 360 / 27, b = (nak + 1) * 360 / 27 - 1e-9
  const r1 = Math.floor(a / 30), r2 = Math.floor(b / 30)
  return r1 === r2 ? [r1] : [r1, r2]
}

export function tara(birthNak: number, dayNak: number) {
  const count = ((dayNak - birthNak + 27) % 27) + 1
  const t = TARAS[(count - 1) % 9]
  return { count, ...t }
}

export function chandra(birthRashi: number, dayRashi: number) {
  const house = ((dayRashi - birthRashi + 12) % 12) + 1
  const good = [1, 3, 6, 7, 10, 11].includes(house)
  const note = house === 8
    ? 'Chandrashtama: the Moon is 8th from your sign. Avoid new beginnings, travel and arguments today; a good day for prayer and rest.'
    : good ? 'The Moon is well placed for you. A supportive day for your plans.'
    : 'The Moon is not strong for you today. Routine work is fine; take important decisions with care.'
  return { house, good, chandrashtama: house === 8, note }
}

/** The Moon's rashi across a span of time, with the moment it changes sign (at most once a day). */
export function moonRashiSpans(fromISO: string, toISO: string): { rashi: number; name: string; end: string }[] {
  const a = new Date(fromISO).getTime(), b = new Date(toISO).getTime()
  const r = (t: number) => Math.floor(moonSidereal(new Date(t)) / 30) % 12
  const r0 = r(a)
  if (r(b) === r0) return [{ rashi: r0, name: RASHIS[r0], end: toISO }]
  let lo = a, hi = b
  while (hi - lo > 30e3) { const mid = (lo + hi) / 2; if (r(mid) === r0) lo = mid; else hi = mid }
  const r1 = r(b)
  return [{ rashi: r0, name: RASHIS[r0], end: new Date(hi).toISOString() }, { rashi: r1, name: RASHIS[r1], end: toISO }]
}

export { NAKSHATRAS, RASHIS }
