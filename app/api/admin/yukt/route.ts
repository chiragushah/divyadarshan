import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { YuktLog, YuktSettings, yuktSettings } from '@/models/Yukt'
import { isAdmin } from '@/lib/shop/server'
import { cloudVoiceReady } from '@/lib/yukt/voice'

export const dynamic = 'force-dynamic'
const STAGES = ['new', 'reviewing', 'fixed', 'wont_fix']

// Daily usage (grouped), answers people flagged, recent questions and the settings.
export async function GET(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  await connectDB()
  const [daily, flagged, recent, settings] = await Promise.all([
    YuktLog.find().sort({ createdAt: -1 }).limit(30000).select('-_id day lang voice tools ok rating ms').lean(),
    YuktLog.find({ review: { $in: STAGES } }).sort({ createdAt: -1 }).limit(300).select('email q a feedback review review_note createdAt lang tools').lean(),
    YuktLog.find().sort({ createdAt: -1 }).limit(100).select('email q a rating ok tools lang voice ms createdAt').lean(),
    yuktSettings(),
  ])
  return NextResponse.json({ daily: daily.map((d: any) => ({ day: d.day, lang: d.lang, voice: !!d.voice, tools: d.tools?.length ? d.tools : ['none'], ok: d.ok !== false, rating: d.rating || 0, ms: d.ms || 0 })), flagged, recent, settings, voiceConfigured: cloudVoiceReady() })
}

// PATCH {id, review, note?}: move a flagged answer on the review board. Won't fix needs a reason.
export async function PATCH(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  if (!STAGES.includes(b.review) || !/^[a-f0-9]{24}$/.test(String(b.id || ''))) return NextResponse.json({ error: 'Unknown stage' }, { status: 400 })
  if (b.review === 'wont_fix' && String(b.note || '').trim().length < 3) return NextResponse.json({ error: 'Say why it will not be fixed' }, { status: 400 })
  await connectDB()
  const set: any = { review: b.review }
  if (b.note) set.review_note = String(b.note).slice(0, 500)
  await YuktLog.updateOne({ _id: b.id }, { $set: set })
  return NextResponse.json({ ok: true })
}

// POST settings: validated, then saved.
export async function POST(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const errors: Record<string, string> = {}
  const int = (k: string, lo: number, hi: number) => { const v = Number(b[k]); if (!Number.isInteger(v) || v < lo || v > hi) errors[k] = `${lo} to ${hi}`; return v }
  const num = (k: string, lo: number, hi: number) => { const v = Number(b[k]); if (!(v >= lo && v <= hi)) errors[k] = `${lo} to ${hi}`; return v }
  const free_daily = int('free_daily', 0, 500), member_daily = int('member_daily', 1, 2000)
  if (!errors.free_daily && !errors.member_daily && member_daily < free_daily) errors.member_daily = 'Should be at least the free limit'
  const speak_free_daily = int('speak_free_daily', 0, 200), speak_member_daily = int('speak_member_daily', 0, 1000)
  if (!errors.speak_free_daily && !errors.speak_member_daily && speak_member_daily < speak_free_daily) errors.speak_member_daily = 'Should be at least the free limit'
  const voice_pitch = num('voice_pitch', 0.5, 2), voice_rate = num('voice_rate', 0.6, 1.6)
  const greeting_en = String(b.greeting_en || '').trim(), greeting_hi = String(b.greeting_hi || '').trim()
  if (greeting_en.length < 10 || greeting_en.length > 400) errors.greeting_en = '10 to 400 characters'
  if (greeting_hi.length < 10 || greeting_hi.length > 400) errors.greeting_hi = '10 to 400 characters'
  const extra_rules = String(b.extra_rules || '').trim()
  if (extra_rules.length > 2000) errors.extra_rules = 'Up to 2,000 characters'
  if (Object.keys(errors).length) return NextResponse.json({ error: 'Please check the highlighted fields.', errors }, { status: 400 })
  await connectDB()
  await YuktSettings.updateOne({ key: 'main' }, { $set: { enabled: !!b.enabled, web_search: !!b.web_search, free_daily, member_daily, voice_pitch, voice_rate, cloud_voice: !!b.cloud_voice, speak_free_daily, speak_member_daily, greeting_en, greeting_hi, extra_rules, updated_by: 'admin' } }, { upsert: true })
  return NextResponse.json({ ok: true })
}
