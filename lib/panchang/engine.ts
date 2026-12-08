// ─────────────────────────────────────────────────────────────────────────────
// Panchang engine — computed from real astronomy, not looked up.
//
// Uses the `astronomy-engine` ephemeris for Sun/Moon positions and sunrise /
// sunset / moonrise / moonset. Everything else (tithi, nakshatra, yoga,
// karana, lunar month, muhurats) is derived from those positions, the way a
// drik (observational) panchang is: Lahiri (Chitrapaksha) ayanamsa, true Sun and
// Moon, local sunrise to next sunrise as the "Hindu day".
//
// All times are returned as ISO strings (UTC instant); format them in IST.
// ─────────────────────────────────────────────────────────────────────────────
import * as Astronomy from 'astronomy-engine'

export const IST_OFFSET_MIN = 330
const MS_MIN = 60_000
const MS_DAY = 86_400_000

export const TITHI_NAMES = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami',
  'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi',
] as const

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
  'Uttara Bhadrapada', 'Revati',
] as const

export const YOGAS = [
  'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula',
  'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan',
  'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti',
] as const

const MOVABLE_KARANAS = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti (Bhadra)'] as const

export const RASHIS = [
  'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena',
] as const

export const MASAS = [
  'Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada', 'Ashvina', 'Kartika',
  'Margashirsha', 'Pausha', 'Magha', 'Phalguna',
] as const

const RITUS = ['Vasanta', 'Grishma', 'Varsha', 'Sharad', 'Hemanta', 'Shishira'] as const

export const VARAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

const SAMVATSARAS = [
  'Prabhava', 'Vibhava', 'Shukla', 'Pramoda', 'Prajapati', 'Angira', 'Shrimukha', 'Bhava', 'Yuva', 'Dhatri',
  'Ishvara', 'Bahudhanya', 'Pramathi', 'Vikrama', 'Vrisha', 'Chitrabhanu', 'Subhanu', 'Tarana', 'Parthiva', 'Vyaya',
  'Sarvajit', 'Sarvadhari', 'Virodhi', 'Vikriti', 'Khara', 'Nandana', 'Vijaya', 'Jaya', 'Manmatha', 'Durmukhi',
  'Hevilambi', 'Vilambi', 'Vikari', 'Sharvari', 'Plava', 'Shubhakrit', 'Shobhakrit', 'Krodhi', 'Vishvavasu', 'Parabhava',
  'Plavanga', 'Kilaka', 'Saumya', 'Sadharana', 'Virodhakrit', 'Paridhavi', 'Pramadicha', 'Ananda', 'Rakshasa', 'Anala',
  'Pingala', 'Kalayukta', 'Siddharthi', 'Raudra', 'Durmati', 'Dundubhi', 'Rudhirodgari', 'Raktakshi', 'Krodhana', 'Akshaya',
] as const

// ── helpers ──────────────────────────────────────────────────────────────────
const mod = (a: number, n: number) => ((a % n) + n) % n
const wrap180 = (a: number) => mod(a + 180, 360) - 180

export function ayanamsa(d: Date): number {
  // True Lahiri (Chitrapaksha): mean value 23°51'25.5" at J2000 plus precession, plus nutation in longitude,
  // because the Sun and Moon longitudes used here are measured from the true equinox of date.
  const T = (d.getTime() - Date.UTC(2000, 0, 1, 12)) / (36525 * MS_DAY)
  const dpsi = Astronomy.e_tilt(Astronomy.MakeTime(d)).dpsi   // arcseconds
  return 23.857092 + (5028.796195 * T + 1.1054348 * T * T + dpsi) / 3600
}

const sunLon = (d: Date) => Astronomy.SunPosition(d).elon
const moonLon = (d: Date) => Astronomy.EclipticGeoMoon(d).lon
export const sunSidereal = (d: Date) => mod(sunLon(d) - ayanamsa(d), 360)
export const moonSidereal = (d: Date) => mod(moonLon(d) - ayanamsa(d), 360)

const elongation = (d: Date) => mod(moonLon(d) - sunLon(d), 360)
const nakAngle = (d: Date) => moonSidereal(d)
const yogaAngle = (d: Date) => mod(sunSidereal(d) + moonSidereal(d), 360)

type AngleFn = (d: Date) => number

/** First instant after `from` where a monotonically increasing angle crosses `target` (deg). */
function crossAfter(fn: AngleFn, target: number, from: Date, maxDays = 4): Date {
  let lo = from.getTime()
  let hi = lo
  const stepMs = 30 * MS_MIN
  const limit = lo + maxDays * MS_DAY
  while (hi < limit) {
    hi += stepMs
    if (wrap180(fn(new Date(hi)) - target) >= 0) break
    lo = hi
  }
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (wrap180(fn(new Date(mid)) - target) >= 0) hi = mid
    else lo = mid
  }
  return new Date(hi)
}

/** Instant near `guess` (±window) where `fn` crosses `target` going up. */
function crossNear(fn: AngleFn, target: number, guess: Date, windowDays = 3): Date {
  let lo = guess.getTime() - windowDays * MS_DAY
  let hi = guess.getTime() + windowDays * MS_DAY
  for (let i = 0; i < 45; i++) {
    const mid = (lo + hi) / 2
    if (wrap180(fn(new Date(mid)) - target) >= 0) hi = mid
    else lo = mid
  }
  return new Date(hi)
}

export interface Location { name: string; lat: number; lng: number }

export function istMidnight(y: number, m: number, d: number): Date {
  return new Date(Date.UTC(y, m - 1, d) - IST_OFFSET_MIN * MS_MIN)
}

function sunTimes(date: Date, loc: Location) {
  const obs = new Astronomy.Observer(loc.lat, loc.lng, 0)
  const rise = Astronomy.SearchRiseSet(Astronomy.Body.Sun, obs, +1, date, 1.2)
  const set = rise ? Astronomy.SearchRiseSet(Astronomy.Body.Sun, obs, -1, rise.date, 1.2) : null
  return { rise: rise?.date ?? null, set: set?.date ?? null }
}

function moonTimes(date: Date, loc: Location) {
  const obs = new Astronomy.Observer(loc.lat, loc.lng, 0)
  // Panchang convention: the Moon's centre at geometric altitude 0 (matches drik-style sources).
  const rise = Astronomy.SearchAltitude(Astronomy.Body.Moon, obs, +1, date, 1.2, 0)
  const set = Astronomy.SearchAltitude(Astronomy.Body.Moon, obs, -1, date, 1.2, 0)
  return { rise: rise?.date ?? null, set: set?.date ?? null }
}

/** Moonrise and moonset shown to readers: the first of each on the calendar date (IST), by the standard rule
 *  (upper limb at the horizon, with refraction). This is what most published panchangs print, including a moonrise
 *  that falls before sunrise. */
function moonTimesForDate(dayStart: Date, loc: Location) {
  const obs = new Astronomy.Observer(loc.lat, loc.lng, 0)
  const end = dayStart.getTime() + MS_DAY
  const rise = Astronomy.SearchRiseSet(Astronomy.Body.Moon, obs, +1, dayStart, 1)
  const set = Astronomy.SearchRiseSet(Astronomy.Body.Moon, obs, -1, dayStart, 1)
  return { rise: rise && rise.date.getTime() < end ? rise.date : null, set: set && set.date.getTime() < end ? set.date : null }
}

// ── segments (tithi / nakshatra / yoga / karana in force across the Hindu day) ──
export interface Segment { index: number; name: string; extra?: string; end: string }

function segments(fn: AngleFn, step: number, count: number, from: Date, to: Date, nameOf: (i: number) => { name: string; extra?: string }): Segment[] {
  const out: Segment[] = []
  let t = from
  for (let guard = 0; guard < 6; guard++) {
    const idx = Math.floor(fn(t) / step) % count
    const end = crossAfter(fn, mod((Math.floor(fn(t) / step) + 1) * step, 360), t, 3)
    const n = nameOf(idx)
    out.push({ index: idx, name: n.name, extra: n.extra, end: end.toISOString() })
    if (end.getTime() >= to.getTime()) break
    t = new Date(end.getTime() + 1000)
  }
  return out
}

export function tithiLabel(num: number): { name: string; paksha: 'Shukla' | 'Krishna' } {
  if (num === 15) return { name: 'Purnima', paksha: 'Shukla' }
  if (num === 30) return { name: 'Amavasya', paksha: 'Krishna' }
  const i = (num - 1) % 15
  return { name: TITHI_NAMES[i], paksha: num <= 15 ? 'Shukla' : 'Krishna' }
}

function karanaName(k: number): string {
  if (k === 0) return 'Kimstughna'
  if (k === 57) return 'Shakuni'
  if (k === 58) return 'Chatushpada'
  if (k === 59) return 'Naga'
  return MOVABLE_KARANAS[(k - 1) % 7]
}

// ── lunar month / year ───────────────────────────────────────────────────────
export interface LunarInfo {
  masaAmanta: string
  masaPurnimanta: string
  adhik: boolean
  ritu: string
  ayana: 'Uttarayana' | 'Dakshinayana'
  vikramSamvat: number
  shakaYear: number
  samvatsara: string
}

function lunarInfo(at: Date): LunarInfo {
  const e = elongation(at)
  const prevNM = crossNear(elongation, 0, new Date(at.getTime() - (e / 12.19) * MS_DAY), 2.5)
  const nextNM = crossNear(elongation, 0, new Date(prevNM.getTime() + 29.53 * MS_DAY), 2.5)
  const r1 = Math.floor(sunSidereal(prevNM) / 30)
  const r2 = Math.floor(sunSidereal(nextNM) / 30)
  const adhik = r1 === r2
  const idx = adhik ? (r2 + 1) % 12 : r2
  const paksha = elongation(at) < 180 ? 'Shukla' : 'Krishna'
  const purnIdx = !adhik && paksha === 'Krishna' ? (idx + 1) % 12 : idx
  const sunS = sunSidereal(at)
  const ayana = sunS >= 270 || sunS < 90 ? 'Uttarayana' : 'Dakshinayana'
  // Chaitra Shukla Pratipada starts the new Vikram/Shaka year; use the Gregorian year + lunar month to place us.
  const ist = new Date(at.getTime() + IST_OFFSET_MIN * MS_MIN)
  const gy = ist.getUTCFullYear()
  const gm = ist.getUTCMonth() + 1
  // Months Chaitra..Ashvina/Kartika fall mostly Mar–Nov; Pausha..Phalguna fall Dec–Mar of the following Gregorian year.
  // A lunar month index >= 9 (Pausha, Magha, Phalguna) seen in Jan–Mar belongs to the year that began the previous spring.
  const beforeNewYear = idx >= 8 && gm <= 4
  const shaka = (beforeNewYear ? gy - 1 : gy) - 78
  const vikram = (beforeNewYear ? gy - 1 : gy) + 57
  return {
    masaAmanta: (adhik ? 'Adhik ' : '') + MASAS[idx],
    masaPurnimanta: (adhik ? 'Adhik ' : '') + MASAS[purnIdx],
    adhik,
    ritu: RITUS[Math.floor(((Math.floor(sunS / 30) + 1) % 12) / 2)],  // solar ritu from the Sun's sidereal rashi
    ayana,
    vikramSamvat: vikram,
    shakaYear: shaka,
    samvatsara: SAMVATSARAS[mod(shaka + 11, 60)],
  }
}

// ── muhurat building blocks ──────────────────────────────────────────────────
export interface Span { name: string; start: string; end: string }

const iso = (ms: number) => new Date(ms).toISOString()

// Eighth-of-the-day slot (1..8) that Rahu / Yamaganda / Gulika occupy, by weekday (0 = Sunday).
const RAHU = [8, 2, 7, 5, 6, 4, 3]
const YAMA = [5, 4, 3, 2, 1, 7, 6]
const GULIKA = [7, 6, 5, 4, 3, 2, 1]

export const CHOGHADIYA_CYCLE = ['Udveg', 'Chal', 'Labh', 'Amrit', 'Kaal', 'Shubh', 'Rog'] as const
const CHOG_DAY_START = ['Udveg', 'Amrit', 'Rog', 'Labh', 'Shubh', 'Chal', 'Kaal']
const CHOG_NIGHT_CYCLE = ['Shubh', 'Amrit', 'Chal', 'Rog', 'Kaal', 'Labh', 'Udveg']
const CHOG_NIGHT_START = ['Shubh', 'Chal', 'Kaal', 'Udveg', 'Amrit', 'Rog', 'Labh']

export const HORA_LORDS = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars'] as const
const DAY_LORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']

export interface HoraSpan extends Span { night: boolean }

export interface PanchangDay {
  dateKey: string // YYYY-MM-DD (IST civil date)
  location: Location
  vara: string
  varaIndex: number
  sunrise: string
  sunset: string
  nextSunrise: string
  moonrise: string | null
  moonset: string | null
  dayLengthMin: number
  tithis: Segment[]
  nakshatras: Segment[]
  yogas: Segment[]
  karanas: Segment[]
  paksha: 'Shukla' | 'Krishna'
  tithiAtSunrise: number // 1..30
  sunRashi: string
  moonRashi: string
  lunar: LunarInfo
  rahuKaal: Span
  yamaganda: Span
  gulika: Span
  abhijit: Span
  brahmaMuhurta: Span
  choghadiya: (Span & { night: boolean })[]
  hora: HoraSpan[]
  flags: string[]
}

export function computePanchang(y: number, m: number, d: number, loc: Location): PanchangDay {
  const dayStart = istMidnight(y, m, d)
  const ist = new Date(Date.UTC(y, m - 1, d, 12))
  const vi = ist.getUTCDay()
  const { rise, set } = sunTimes(dayStart, loc)
  if (!rise || !set) throw new Error('Sunrise/sunset not available for this location and date')
  const nextRise = sunTimes(new Date(dayStart.getTime() + MS_DAY), loc).rise!
  const moon = moonTimes(rise, loc)
  const moonShown = moonTimesForDate(dayStart, loc)

  const rs = rise.getTime(), ss = set.getTime(), nr = nextRise.getTime()
  const dayLen = ss - rs
  const nightLen = nr - ss
  const part = dayLen / 8

  const tithis = segments(elongation, 12, 30, rise, nextRise, i => {
    const t = tithiLabel(i + 1)
    return { name: t.name, extra: t.paksha }
  })
  const nakshatras = segments(nakAngle, 360 / 27, 27, rise, nextRise, i => ({ name: NAKSHATRAS[i] }))
  const yogas = segments(yogaAngle, 360 / 27, 27, rise, nextRise, i => ({ name: YOGAS[i] }))
  const karanas = segments(elongation, 6, 60, rise, nextRise, k => ({ name: karanaName(k) }))

  const tithiNum = tithis[0].index + 1
  const slot = (n: number, name: string): Span => ({ name, start: iso(rs + (n - 1) * part), end: iso(rs + n * part) })

  const abhStart = rs + (dayLen / 15) * 7
  const abhEnd = rs + (dayLen / 15) * 8

  // Choghadiya: 8 day + 8 night
  const chog: (Span & { night: boolean })[] = []
  const dStart = CHOGHADIYA_CYCLE.indexOf(CHOG_DAY_START[vi] as never)
  for (let i = 0; i < 8; i++) {
    chog.push({ name: CHOGHADIYA_CYCLE[(dStart + i) % 7], start: iso(rs + i * part), end: iso(rs + (i + 1) * part), night: false })
  }
  const nPart = nightLen / 8
  const nStart = CHOG_NIGHT_CYCLE.indexOf(CHOG_NIGHT_START[vi])
  for (let i = 0; i < 8; i++) {
    chog.push({ name: CHOG_NIGHT_CYCLE[(nStart + i) % 7], start: iso(ss + i * nPart), end: iso(ss + (i + 1) * nPart), night: true })
  }

  // Hora: 12 day + 12 night, starting with the weekday lord.
  const first = HORA_LORDS.indexOf(DAY_LORD[vi] as never)
  const hora: HoraSpan[] = []
  for (let i = 0; i < 12; i++) {
    hora.push({ name: HORA_LORDS[(first + i) % 7], start: iso(rs + (dayLen / 12) * i), end: iso(rs + (dayLen / 12) * (i + 1)), night: false })
  }
  for (let i = 0; i < 12; i++) {
    hora.push({ name: HORA_LORDS[(first + 12 + i) % 7], start: iso(ss + (nightLen / 12) * i), end: iso(ss + (nightLen / 12) * (i + 1)), night: true })
  }

  const flags: string[] = []
  const sunriseTithi = tithiNum
  // A tithi counts for the day if it is in force at sunrise, or if it begins and ends between two sunrises
  // (a "kshaya" tithi: it would otherwise be skipped by the sunrise rule).
  const marks = (nums: number[]) => nums.includes(sunriseTithi) || tithis.some(t => nums.includes(t.index + 1) && new Date(t.end).getTime() < nr)
  if (marks([11, 26])) flags.push('Ekadashi')
  if (marks([15])) flags.push('Purnima')
  if (marks([30])) flags.push('Amavasya')
  // Pradosh: Trayodashi prevailing at sunset
  const tAtSunset = Math.floor(elongation(set) / 12) + 1
  if (tAtSunset === 13 || tAtSunset === 28) flags.push('Pradosh')
  // Sankashti Chaturthi: Krishna Chaturthi (19) prevailing at moonrise; Vinayaka Chaturthi: Shukla Chaturthi (4) at midday
  if (moon.rise) {
    const tMoon = Math.floor(elongation(moon.rise) / 12) + 1
    if (tMoon === 19) flags.push('Sankashti Chaturthi')
  }
  const tMid = Math.floor(elongation(new Date(rs + dayLen / 2)) / 12) + 1
  if (tMid === 4) flags.push('Vinayaka Chaturthi')
  if (tMid === 8 || tMid === 23) flags.push('Ashtami')
  if (tMid === 14 || tMid === 29) flags.push('Chaturdashi')

  return {
    dateKey: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    location: loc,
    vara: VARAS[vi],
    varaIndex: vi,
    sunrise: rise.toISOString(),
    sunset: set.toISOString(),
    nextSunrise: nextRise.toISOString(),
    moonrise: moonShown.rise ? moonShown.rise.toISOString() : null,
    moonset: moonShown.set ? moonShown.set.toISOString() : null,
    dayLengthMin: Math.round(dayLen / MS_MIN),
    tithis, nakshatras, yogas, karanas,
    paksha: tithiNum <= 15 ? 'Shukla' : 'Krishna',
    tithiAtSunrise: tithiNum,
    sunRashi: RASHIS[Math.floor(sunSidereal(rise) / 30)],
    moonRashi: RASHIS[Math.floor(moonSidereal(rise) / 30)],
    lunar: lunarInfo(rise),
    rahuKaal: slot(RAHU[vi], 'Rahu Kaal'),
    yamaganda: slot(YAMA[vi], 'Yamaganda'),
    gulika: slot(GULIKA[vi], 'Gulika Kaal'),
    abhijit: { name: 'Abhijit Muhurat', start: iso(abhStart), end: iso(abhEnd) },
    brahmaMuhurta: { name: 'Brahma Muhurta', start: iso(rs - 96 * MS_MIN), end: iso(rs - 48 * MS_MIN) },
    choghadiya: chog,
    hora,
    flags,
  }
}

// ── formatting (always IST) ──────────────────────────────────────────────────
export function fmtTime(isoStr: string | null, withDate = false): string {
  if (!isoStr) return '—'
  // Rounded to the nearest minute, as printed panchangs do.
  const d = new Date(Math.round(new Date(isoStr).getTime() / MS_MIN) * MS_MIN)
  const t = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).toUpperCase()
  if (!withDate) return t
  const day = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })
  return `${t}, ${day}`
}

/** Time-with-date only when it falls outside the given civil day (IST). */
export function fmtEnd(isoStr: string, dateKey: string): string {
  const key = new Date(Math.round(new Date(isoStr).getTime() / MS_MIN) * MS_MIN + IST_OFFSET_MIN * MS_MIN).toISOString().slice(0, 10)
  return fmtTime(isoStr, key !== dateKey)
}

export function parseDateKey(s: string | undefined | null): { y: number; m: number; d: number } | null {
  if (!s) return null
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s)
  if (!m) return null
  const y = +m[1], mo = +m[2], d = +m[3]
  if (mo < 1 || mo > 12 || d < 1 || y < 1950 || y > 2100) return null
  if (d > new Date(Date.UTC(y, mo, 0)).getUTCDate()) return null
  return { y, m: mo, d }
}

export function todayIST(): { y: number; m: number; d: number } {
  const t = new Date(Date.now() + IST_OFFSET_MIN * MS_MIN)
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }
}

/** The Hindu day runs sunrise to sunrise: before today's sunrise the current vara is still yesterday's. */
export function hinduToday(loc: Location): { y: number; m: number; d: number } {
  const t = todayIST()
  const p = computePanchang(t.y, t.m, t.d, loc)
  if (Date.now() >= Date.parse(p.sunrise)) return t
  const prev = new Date(Date.UTC(t.y, t.m - 1, t.d - 1))
  return { y: prev.getUTCFullYear(), m: prev.getUTCMonth() + 1, d: prev.getUTCDate() }
}
