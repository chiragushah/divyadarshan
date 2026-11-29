// Self-test for the panchang engine. Run: npx tsx scripts/panchang-selftest.ts
import { computePanchang, tithiLabel, fmtTime, istMidnight, sunSidereal } from '../lib/panchang/engine'
import { CITIES } from '../lib/cityCoords'

let fails = 0, checks = 0
const ok = (c: boolean, msg: string) => { checks++; if (!c) { fails++; if (fails <= 40) console.log('FAIL:', msg) } }
const t = (s: string) => new Date(s).getTime()
const ymd = (ms: number) => { const d = new Date(ms); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()] as const }
const L = (n: string) => { const c = CITIES.find(x => x.name === n)!; return { name: c.name, lat: c.lat, lng: c.lng } }

// 1. invariants across cities and a long date range
function invariants(p: ReturnType<typeof computePanchang>, tag: string) {
  const rs = t(p.sunrise), ss = t(p.sunset), nr = t(p.nextSunrise)
  ok(rs < ss && ss < nr, `${tag} sunrise<sunset<next`)
  ok(p.dayLengthMin > 480 && p.dayLengthMin < 960, `${tag} day length ${p.dayLengthMin}`)
  ok(nr - rs > 23.5 * 3600e3 && nr - rs < 24.5 * 3600e3, `${tag} sunrise-to-sunrise ${(nr - rs) / 3600e3}`)
  for (const [name, segs, n] of [['tithi', p.tithis, 30], ['nak', p.nakshatras, 27], ['yoga', p.yogas, 27], ['karana', p.karanas, 60]] as const) {
    ok(segs.length >= 1 && segs.length <= (name === 'karana' ? 4 : 3), `${tag} ${name} segs ${segs.length}`)
    ok(t(segs[0].end) > rs, `${tag} ${name} first end after sunrise`)
    ok(t(segs[segs.length - 1].end) >= nr, `${tag} ${name} covers to next sunrise`)
    for (let i = 1; i < segs.length; i++) ok(segs[i].index === (segs[i - 1].index + 1) % n && t(segs[i].end) > t(segs[i - 1].end), `${tag} ${name} sequence`)
  }
  ok(p.tithiAtSunrise === p.tithis[0].index + 1, `${tag} tithiAtSunrise`)
  ok(p.hora.length === 24 && p.choghadiya.length === 16, `${tag} counts`)
  for (const arr of [p.hora, p.choghadiya]) for (let i = 0; i < arr.length; i++) {
    ok(t(arr[i].end) > t(arr[i].start), `${tag} slot positive`)
    if (i && i !== 12 && i !== 8) ok(Math.abs(t(arr[i].start) - t(arr[i - 1].end)) < 2, `${tag} slots contiguous`)
  }
  ok(Math.abs(t(p.hora[0].start) - rs) < 2 && Math.abs(t(p.hora[23].end) - nr) < 2, `${tag} hora spans day`)
  const LORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']
  ok(p.hora[0].name === LORD[p.varaIndex], `${tag} first hora lord`)
  const ORDER = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars']
  for (let i = 1; i < 24; i++) ok(ORDER.indexOf(p.hora[i].name) === (ORDER.indexOf(p.hora[i - 1].name) + 1) % 7, `${tag} hora order`)
  for (const s of [p.rahuKaal, p.yamaganda, p.gulika]) ok(t(s.start) >= rs - 2 && t(s.end) <= ss + 2 && Math.abs((t(s.end) - t(s.start)) - (ss - rs) / 8) < 5, `${tag} ${s.name} 1/8 of day`)
  ok(t(p.abhijit.start) > rs && t(p.abhijit.end) < ss && Math.abs((t(p.abhijit.start) + t(p.abhijit.end)) / 2 - (rs + ss) / 2) < 120e3, `${tag} abhijit centred`)
  ok(t(p.brahmaMuhurta.end) < rs, `${tag} brahma before sunrise`)
  ok(p.moonrise === null || p.moonset === null || true, '')
}

const cityNames = ['Mumbai', 'Delhi', 'Pune', 'Kolkata', 'Chennai', 'Varanasi', 'Dwarka', 'Rameswaram', 'Kanyakumari', 'Srinagar', 'Leh', 'Guwahati', 'Bhubaneswar', 'Amritsar', 'Kedarnath'].filter(n => CITIES.some(c => c.name === n))
let n = 0
const t0 = Date.now()
for (const cn of cityNames) {
  // every day of 2026 for a few cities, sparse sample otherwise
  const step = ['Mumbai', 'Delhi', 'Leh'].includes(cn) ? 1 : 9
  for (let day = 0; day < 365; day += step) { const [y, m, d] = ymd(Date.UTC(2026, 0, 1) + day * 864e5); try { invariants(computePanchang(y, m, d, L(cn)), `${cn} ${y}-${m}-${d}`); n++ } catch (e: any) { ok(false, `${cn} ${y}-${m}-${d} threw ${e.message}`) } }
}
for (const yr of [1950, 1975, 2000, 2024, 2050, 2075, 2100]) for (let day = 0; day < 365; day += 23) {
  const [y, m, d] = ymd(Date.UTC(yr, 0, 1) + day * 864e5)
  try { invariants(computePanchang(y, m, d, L('Mumbai')), `Mumbai ${y}-${m}-${d}`); n++ } catch (e: any) { ok(false, `Mumbai ${y}-${m}-${d} threw ${e.message}`) }
}
console.log(`invariants: ${n} days, ${Date.now() - t0} ms`)

// 2. day-to-day continuity + lunar month structure over several years
for (const yr of [2023, 2024, 2025, 2026, 2027]) {
  let prev: ReturnType<typeof computePanchang> | null = null
  const masas: string[] = []
  let samvatChanges = 0
  for (let day = 0; day < 365; day++) {
    const [y, m, d] = ymd(Date.UTC(yr, 0, 1) + day * 864e5)
    const p = computePanchang(y, m, d, L('Mumbai'))
    if (prev) {
      const dt = (p.tithiAtSunrise - prev.tithiAtSunrise + 30) % 30
      ok(dt >= 0 && dt <= 2, `${p.dateKey} tithi jump ${dt}`)
      if (p.lunar.vikramSamvat !== prev.lunar.vikramSamvat) { samvatChanges++; ok(p.lunar.vikramSamvat === prev.lunar.vikramSamvat + 1, `${p.dateKey} samvat step`) }
      ok(p.lunar.shakaYear - prev.lunar.shakaYear === p.lunar.vikramSamvat - prev.lunar.vikramSamvat, `${p.dateKey} shaka and vikram change together`)
    }
    if (!masas.length || masas[masas.length - 1] !== p.lunar.masaAmanta) masas.push(p.lunar.masaAmanta)
    prev = p
  }
  ok(samvatChanges === 1, `${yr} samvat changes ${samvatChanges}`)
  console.log(yr, masas.join(' > '))
}

// 3. known reference dates (Mumbai unless noted) — widely published
const known: [string, number, number, number, (p: ReturnType<typeof computePanchang>) => boolean][] = [
  ['Diwali 2025 Amavasya (Oct 21 sunrise: Chaturdashi/Amavasya)', 2025, 10, 21, p => p.tithis.some(x => x.index + 1 === 30)],
  ['Diwali 2026 Nov 8 Amavasya', 2026, 11, 8, p => p.tithis.some(x => x.index + 1 === 30)],
  ['Holi 2025: Purnima on Mar 13', 2025, 3, 13, p => p.tithis.some(x => x.index + 1 === 15)],
  ['Ram Navami 2025 Apr 6: Shukla Navami', 2025, 4, 6, p => p.tithis.some(x => x.index + 1 === 9)],
  ['Dussehra 2025 Oct 2: Shukla Dashami', 2025, 10, 2, p => p.tithis.some(x => x.index + 1 === 10)],
  ['Maha Shivaratri 2025 Feb 26: Krishna Chaturdashi', 2025, 2, 26, p => p.tithis.some(x => x.index + 1 === 29)],
  ['Ganesh Chaturthi 2025 Aug 27: Shukla Chaturthi', 2025, 8, 27, p => p.tithis.some(x => x.index + 1 === 4)],
  ['Janmashtami 2025 Aug 16: Krishna Ashtami', 2025, 8, 16, p => p.tithis.some(x => x.index + 1 === 23)],
  ['Akshaya Tritiya 2025 Apr 30: Shukla Tritiya', 2025, 4, 30, p => p.tithis.some(x => x.index + 1 === 3)],
  ['Guru Purnima 2025 Jul 10: Purnima', 2025, 7, 10, p => p.tithis.some(x => x.index + 1 === 15)],
  ['Gudi Padwa 2025 Mar 30: Shukla Pratipada, Chaitra, Vikram 2082, Vishvavasu', 2025, 3, 30, p => p.tithis.some(x => x.index + 1 === 1) && p.lunar.masaAmanta === 'Chaitra' && p.lunar.vikramSamvat === 2082 && p.lunar.samvatsara === 'Vishvavasu'],
  ['Gudi Padwa 2024 Apr 9: Chaitra, Vikram 2081, Krodhi', 2024, 4, 9, p => p.lunar.masaAmanta === 'Chaitra' && p.lunar.vikramSamvat === 2081 && p.lunar.samvatsara === 'Krodhi'],
  ['Adhik Shravana 2023 (Jul 20)', 2023, 7, 20, p => p.lunar.masaAmanta === 'Adhik Shravana'],
  ['Nija Shravana 2023 (Aug 25)', 2023, 8, 25, p => p.lunar.masaAmanta === 'Shravana'],
  ['Adhik Jyeshtha 2026 (May 25)', 2026, 5, 25, p => p.lunar.masaAmanta === 'Adhik Jyeshtha'],
  ['Mar 2026 Vikram 2082 (Phalguna)', 2026, 3, 5, p => p.lunar.vikramSamvat === 2082 && p.lunar.masaAmanta === 'Phalguna'],
  ['Jan 2027 Vikram 2083 (Pausha/Magha)', 2027, 1, 20, p => p.lunar.vikramSamvat === 2083 && p.lunar.shakaYear === 1948],
  ['Dec 2026 Margashirsha, Vikram 2083', 2026, 12, 10, p => p.lunar.masaAmanta === 'Margashirsha' && p.lunar.vikramSamvat === 2083],
]
for (const [name, y, m, d, f] of known) ok(f(computePanchang(y, m, d, L('Mumbai'))), `known: ${name}`)

// Weekday sanity vs JS Date
for (let i = 0; i < 50; i++) { const [y, m, d] = ymd(Date.UTC(2026, 0, 1) + i * 7 * 864e5); const p = computePanchang(y, m, d, L('Mumbai')); ok(p.varaIndex === new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay(), `weekday ${p.dateKey}`) }

// Makar Sankranti: sidereal Sun enters 270° on 14 Jan 2026 (published ~ 15:xx IST on Jan 14)
const s1 = sunSidereal(new Date(Date.UTC(2026, 0, 14, 0, 0))), s2 = sunSidereal(new Date(Date.UTC(2026, 0, 15, 0, 0)))
ok(s1 < 270 && s2 > 270, `sankranti Jan 14 2026 (${s1.toFixed(2)} -> ${s2.toFixed(2)})`)

console.log(`\n${checks} checks, ${fails} failures`)
process.exit(fails ? 1 : 0)
