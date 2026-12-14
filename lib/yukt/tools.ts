// What Yukt can look up. Each tool returns compact JSON text for the model, plus links to show under the answer.
import connectDB from '@/lib/mongodb/connect'
import { Temple } from '@/models/Temple'
import { FESTIVALS } from '@/lib/data/festivals'
import { nextOccurrence } from '@/lib/festivalDates'
import { PRASAD_RECIPES } from '@/lib/data/prasad'
import { computePanchang } from '@/lib/panchang/engine'
import { resolveCity } from '@/components/panchang/panchangUi'
import { KARMA_ACTIONS, LEVELS, levelFor, DAILY_CAP, NOT_EARNING } from '@/lib/karma'
import { KarmaEvent } from '@/models/Karma'
import { PERKS, MEMBERSHIP_PRICE_PAISE } from '@/lib/membership'
import { getMembership } from '@/lib/membershipServer'
import { karmaBalance } from '@/lib/shop/server'
import { PARTNERS } from '@/lib/partners'

export type Link = { title: string; href: string }
export type ToolOut = { text: string; links?: Link[]; sources?: Link[] }
type Ctx = { email: string; lang: 'en' | 'hi' }

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const clip = (s: any, n = 400) => (typeof s === 'string' ? (s.length > n ? s.slice(0, n) + '…' : s) : s)
const iso = (d: Date) => d.toISOString().slice(0, 10)

export const TOOL_SPECS = [
  { name: 'search_temples', description: 'Search DivyaDarshanam\'s temple directory (hundreds of Hindu temples in India) by name, deity, city, state or category such as Jyotirlinga, Char Dham, Shakti Peetha.', parameters: { type: 'object', properties: { query: { type: 'string', description: 'Words to match, e.g. "Shiva Varanasi" or "Ashtavinayak"' }, state: { type: 'string' } }, required: ['query'] } },
  { name: 'get_temple', description: 'Full details of one temple from the directory: timings, best time, dress code, how to reach, festivals, poojas.', parameters: { type: 'object', properties: { slug: { type: 'string', description: 'The temple slug from search_temples' } }, required: ['slug'] } },
  { name: 'festival_info', description: 'Look up a festival in the site\'s guide of 74 festivals: meaning, story, rituals, food, prasad, dates in 2026-2028, temples to visit.', parameters: { type: 'object', properties: { query: { type: 'string', description: 'Festival name, e.g. Diwali, Makar Sankranti, Ganesh Chaturthi' } }, required: ['query'] } },
  { name: 'upcoming_festivals', description: 'The next festivals from today with their dates.', parameters: { type: 'object', properties: { count: { type: 'number' } } } },
  { name: 'panchang', description: 'Panchang for a date and Indian city: sunrise, sunset, tithi, nakshatra, yoga, Rahu kaal, Abhijit muhurta.', parameters: { type: 'object', properties: { city: { type: 'string', description: 'Indian city, default Mumbai' }, date: { type: 'string', description: 'YYYY-MM-DD, default today' } } } },
  { name: 'search_recipes', description: 'Search the prasad recipe book (45 dishes with regional versions).', parameters: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } },
  { name: 'my_account', description: 'The signed-in user\'s karma points, level and membership status.', parameters: { type: 'object', properties: {} } },
  { name: 'site_help', description: 'How DivyaDarshanam works: features, where to find them, karma points rules, membership price and perks, booking partners.', parameters: { type: 'object', properties: { topic: { type: 'string', description: 'e.g. karma, membership, planner, booking, kuldevi, sankalp' } } } },
  { name: 'web_search', description: 'Search the internet for anything not on DivyaDarshanam, or that changes over time (news, current darshan rules, weather, train timings). Use only when the site\'s own tools cannot answer.', parameters: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } },
] as const

const FEATURE_MAP: Record<string, { what: string; href: string }> = {
  explore: { what: 'Temple directory with filters and temples near you', href: '/explore' },
  planner: { what: 'AI yatra planner: day-by-day plan with stays, budget, season and dress code (free: 3 a month; members unlimited)', href: '/plan' },
  budget: { what: 'Budget calculator for travel, stay, food and offerings', href: '/plan/budget' },
  checklist: { what: 'Packing checklist for your destination and season', href: '/plan/checklist' },
  circuits: { what: 'Twelve classic pilgrimage circuits, or build your own', href: '/circuits' },
  panchang: { what: 'Daily panchang for your city, month calendar, and personal Tarabalam/Chandrabalam (members)', href: '/panchang' },
  festivals: { what: 'Festival guide (74 festivals) and upcoming dates with reminders', href: '/festivals' },
  prasad: { what: 'Prasad recipe book with cook mode and puja shopping list', href: '/festivals/prasad' },
  sankalp: { what: 'Write a sankalp, Navagraha guide and the Sankalp wall', href: '/manifest' },
  kuldevi: { what: 'Find your Kuldevi by community, gotra or surname', href: '/kuldevi' },
  journal: { what: 'Pilgrimage journal and visited temples', href: '/yatra/journal' },
  group: { what: 'Group yatras with seats and shared expenses', href: '/yatra/group' },
  challenges: { what: 'Festival challenges that earn bonus karma points', href: '/challenges' },
  invite: { what: 'Invite friends: 100 points per friend who joins', href: '/invite' },
  karma: { what: 'Your karma points and level', href: '/karma' },
  membership: { what: `Membership, ₹${MEMBERSHIP_PRICE_PAISE / 100} a year`, href: '/membership' },
  features: { what: 'Every feature explained', href: '/features' },
}

export async function runTool(name: string, args: any, ctx: Ctx): Promise<ToolOut> {
  try {
    switch (name) {
      case 'search_temples': {
        await connectDB()
        const words = String(args.query || '').split(/\s+/).filter(w => w.length > 1).slice(0, 5)
        if (!words.length) return { text: '[]' }
        const and: any[] = words.map(w => { const re = new RegExp(esc(w), 'i'); return { $or: [{ name: re }, { city: re }, { state: re }, { deity: re }, { categories: re }, { type: re }] } })
        if (args.state) and.push({ state: new RegExp(esc(String(args.state)), 'i') })
        let rows = await (Temple as any).find({ hidden: { $ne: true }, $and: and }).select('slug name city state deity categories').limit(8).lean()
        if (!rows.length && words.length > 1) rows = await (Temple as any).find({ hidden: { $ne: true }, $or: and }).select('slug name city state deity categories').limit(8).lean()
        return { text: JSON.stringify(rows.map((r: any) => ({ slug: r.slug, name: r.name, place: `${r.city}, ${r.state}`, deity: r.deity, groups: (r.categories || []).slice(0, 3) }))), links: rows.slice(0, 4).map((r: any) => ({ title: r.name, href: `/temple/${r.slug}` })) }
      }
      case 'get_temple': {
        await connectDB()
        const t: any = await (Temple as any).findOne({ slug: String(args.slug || ''), hidden: { $ne: true } }).select('slug name city state deity type description timing best_time dress_code how_to_reach festivals nearby_places poojas seasonal_note').lean()
        if (!t) return { text: 'not found' }
        return { text: JSON.stringify({ name: t.name, place: `${t.city}, ${t.state}`, deity: t.deity, about: clip(t.description, 600), timings: t.timing, best_time: t.best_time, dress_code: t.dress_code, how_to_reach: t.how_to_reach, festivals: clip(t.festivals, 300), nearby: (t.nearby_places || []).slice(0, 5), poojas: (t.poojas || []).slice(0, 4).map((p: any) => p.name), seasonal: t.seasonal_note }), links: [{ title: t.name, href: `/temple/${t.slug}` }] }
      }
      case 'festival_info': {
        const q = String(args.query || '').toLowerCase()
        const f = FESTIVALS.find(x => x.name.toLowerCase() === q) || FESTIVALS.find(x => x.name.toLowerCase().includes(q) || (x.alsoKnown || '').toLowerCase().includes(q) || q.includes(x.name.toLowerCase()))
        if (!f) return { text: 'not in the festival guide' }
        const n = nextOccurrence(f)
        return { text: JSON.stringify({ name: f.name, also: f.alsoKnown, deity: f.deity, when: f.whenText, next: n ? iso(n.date) + (n.approx ? ' (approximate)' : '') : null, dates: { 2026: f.dates2026, 2027: f.dates2027, 2028: f.dates2028 }, meaning: clip(f.significance, 500), story: clip(f.mythology, 500), rituals: (f.ritualSteps || []).slice(0, 6).map(s => s.step) || f.howToCelebrate.slice(0, 5), food: f.food.slice(0, 6), prasad: f.prasad.slice(0, 5), temples: f.temples.slice(0, 4).map(t => t.name), greeting: f.greeting }), links: [{ title: f.name, href: `/festivals/${f.slug}` }] }
      }
      case 'upcoming_festivals': {
        const count = Math.min(10, Math.max(1, Number(args.count) || 5))
        const rows = FESTIVALS.map(f => ({ f, n: nextOccurrence(f) })).filter(r => r.n && r.n.daysAway >= 0).sort((a, b) => a.n!.daysAway - b.n!.daysAway).slice(0, count)
        return { text: JSON.stringify(rows.map(r => ({ name: r.f.name, date: iso(r.n!.date), in_days: r.n!.daysAway, approx: r.n!.approx }))), links: [{ title: 'Upcoming festivals', href: '/festivals/upcoming' }] }
      }
      case 'panchang': {
        const loc = resolveCity(args.city || 'Mumbai')
        const today = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10)
        const ds = /^\d{4}-\d{2}-\d{2}$/.test(args.date || '') ? args.date : today
        const [y, m, d] = ds.split('-').map(Number)
        const p: any = computePanchang(y, m, d, loc)
        const tm = (s: any) => s ? new Date(s).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) : null
        const tmd = (s: any) => s ? new Date(s).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : null
        return { text: JSON.stringify({ city: loc.name, date: ds, sunrise: tm(p.sunrise), sunset: tm(p.sunset), tithi: p.tithis?.map((x: any) => `${x.extra ? x.extra + ' ' : ''}${x.name} until ${tmd(x.end)}`), nakshatra: p.nakshatras?.map((x: any) => `${x.name} until ${tmd(x.end)}`), yoga: p.yogas?.[0]?.name, rahu_kaal: `${tm(p.rahuKaal?.start)}–${tm(p.rahuKaal?.end)}`, abhijit: p.abhijit ? `${tm(p.abhijit.start)}–${tm(p.abhijit.end)}` : null, special: p.flags }), links: [{ title: `Panchang for ${loc.name}`, href: `/panchang?date=${ds}&city=${encodeURIComponent(loc.name)}` }] }
      }
      case 'search_recipes': {
        const q = String(args.query || '').toLowerCase()
        const words = q.split(/\s+/).filter(w => w.length > 2)
        const hits = PRASAD_RECIPES.filter((r: any) => { const hay = `${r.name} ${r.alsoCalled || ''} ${r.summary} ${r.variants.map((v: any) => v.region + ' ' + v.title).join(' ')}`.toLowerCase(); return words.length ? words.some(w => hay.includes(w)) : false }).slice(0, 5)
        return { text: JSON.stringify(hits.map((r: any) => ({ id: r.id, name: r.name, summary: r.summary, versions: r.variants.slice(0, 4).map((v: any) => `${v.title} (${v.region})`), serves: r.variants[0]?.serves, time: r.variants[0] ? `${r.variants[0].prep} prep, ${r.variants[0].cook} cook` : null }))), links: hits.slice(0, 3).map((r: any) => ({ title: r.name, href: `/festivals/prasad/${r.id}` })) }
      }
      case 'my_account': {
        await connectDB()
        const [bal, mem, earnedAgg] = await Promise.all([karmaBalance(ctx.email).catch(() => null), getMembership(ctx.email).catch(() => null),
          (KarmaEvent as any).aggregate([{ $match: { user_email: ctx.email, points: { $gt: 0 }, action: { $nin: NOT_EARNING } } }, { $group: { _id: null, total: { $sum: '$points' } } }]).catch(() => [])])
        const lv = levelFor(earnedAgg[0]?.total ?? 0)
        return { text: JSON.stringify({ karma_points_balance: bal, earned_in_total: earnedAgg[0]?.total ?? 0, level: lv.level.name, next_level: lv.next?.name, points_to_next: lv.toNext, member: !!(mem && new Date(mem.expires_at) > new Date()), member_until: mem?.expires_at ? iso(new Date(mem.expires_at)) : null }), links: [{ title: 'My karma points', href: '/karma' }] }
      }
      case 'site_help': {
        const topic = String(args.topic || '').toLowerCase()
        const karma = { earn: Object.entries(KARMA_ACTIONS).filter(([, a]: any) => a.points > 0).map(([, a]: any) => `${a.label}: +${a.points}`), daily_cap: DAILY_CAP, levels: LEVELS.map(l => `${l.name} from ${l.min}`), bonuses: ['7-day panchang streak +25', '30-day streak +100', 'friend joins with your invite +100 (friend gets 50)', 'festival challenges 75-200 (double for members)'], use: 'Up to 20% off membership (100 points = ₹10). No cash value.' }
        const membership = { price: `₹${MEMBERSHIP_PRICE_PAISE / 100} a year`, perks: PERKS.map(p => `${p.member} (free: ${p.free})`), note: 'Until payments go live, every signed-in user gets all member features.' }
        const booking = { travel: PARTNERS.filter(p => p.cat !== 'groceries').map(p => `${p.name} (${p.cat})`), groceries: PARTNERS.filter(p => p.cat === 'groceries').map(p => p.name), where: 'Booking links on the AI plan page and temple pages; ingredient order links on recipes and the puja shopping list.' }
        const pick = topic.includes('karma') || topic.includes('point') ? { karma } : topic.includes('member') ? { membership } : topic.includes('book') || topic.includes('grocer') || topic.includes('order') ? { booking } : { features: FEATURE_MAP, karma, membership }
        const links = Object.entries(FEATURE_MAP).filter(([k]) => topic && (topic.includes(k) || k.includes(topic.split(' ')[0]))).slice(0, 3).map(([, v]) => ({ title: v.what.split(':')[0].split(',')[0], href: v.href }))
        return { text: JSON.stringify(pick), links: links.length ? links : [{ title: 'All features', href: '/features' }] }
      }
      case 'web_search': return await webSearch(String(args.query || ''), ctx.lang)
    }
    return { text: 'unknown tool' }
  } catch (e: any) {
    return { text: `tool error: ${String(e?.message || e).slice(0, 120)}` }
  }
}

/** Live web search through Claude's web search tool. Returns a short factual summary and its sources. */
async function webSearch(query: string, lang: 'en' | 'hi'): Promise<ToolOut> {
  const key = process.env.ANTHROPIC_API_KEY
  if (!key || !query) return { text: 'web search is not available right now' }
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({
      model: process.env.YUKT_SEARCH_MODEL || 'claude-sonnet-4-20250514', max_tokens: 700,
      tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: 2, user_location: { type: 'approximate', country: 'IN', timezone: 'Asia/Kolkata' } }],
      messages: [{ role: 'user', content: `Search the web and give a short, factual answer (max 120 words) for an Indian pilgrim. Say plainly if sources disagree or the answer is uncertain. Question: ${query}` }],
    }),
    signal: AbortSignal.timeout(25000),
  })
  if (!r.ok) return { text: 'web search failed' }
  const j: any = await r.json()
  const text = (j.content || []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('').trim()
  const sources: Link[] = []
  for (const b of j.content || []) for (const c of b.citations || []) if (c.url && !sources.some(s => s.href === c.url)) sources.push({ title: c.title || new URL(c.url).hostname, href: c.url })
  return { text: text || 'no result', sources: sources.slice(0, 4) }
}
