import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { YuktLog, yuktSettings } from '@/models/Yukt'
import { sessionUser } from '@/lib/shop/server'
import { isMember } from '@/lib/membershipServer'
import { askYukt } from '@/lib/yukt/llm'
import { istDay } from '@/lib/karma'
import { getLang, getT } from '@/lib/i18n/server'
import { isYuktLang, GREETING_GU, GREETING_MR } from '@/lib/yukt/langs'
import { cloudVoiceReady, speakAllowance } from '@/lib/yukt/voice'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

async function allowance(email: string) {
  const s = await yuktSettings()
  const member = await isMember(email).catch(() => false)
  const limit = member ? s.member_daily : s.free_daily
  const used = await YuktLog.countDocuments({ email, day: istDay() })
  return { s, member, limit, used }
}

// GET: greeting, voice settings and how many questions are left today.
export async function GET() {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ signedIn: false })
  await connectDB()
  const { s, member, limit, used } = await allowance(u.email)
  const lang = getLang()
  const cloud = s.cloud_voice && cloudVoiceReady()
  const sp = cloud ? await speakAllowance(u.email, member, s) : { left: 0 }
  return NextResponse.json({ signedIn: true, enabled: s.enabled, greeting: lang === 'hi' ? s.greeting_hi : s.greeting_en, greetings: { en: s.greeting_en, hi: s.greeting_hi, gu: GREETING_GU, mr: GREETING_MR }, siteLang: lang, member, limit, left: Math.max(0, limit - used), voice: { pitch: s.voice_pitch, rate: s.voice_rate }, cloudVoice: cloud, speakLeft: sp.left })
}

// POST {messages:[{role,content}], voice?}: ask Yukt.
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in to talk to Yukt.') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const msgs = Array.isArray(b.messages) ? b.messages : []
  const history = msgs.slice(-12).filter((m: any) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim()).map((m: any) => ({ role: m.role, content: String(m.content).slice(0, 1200) }))
  const q = history[history.length - 1]
  if (!q || q.role !== 'user') return NextResponse.json({ error: t('Type or say your question first.') }, { status: 400 })
  if (q.content.trim().length < 2) return NextResponse.json({ error: t('Type or say your question first.') }, { status: 400 })
  await connectDB()
  const { s, member, limit, used } = await allowance(u.email)
  if (!s.enabled) return NextResponse.json({ error: t('Yukt is resting right now. Please try again later.') }, { status: 503 })
  if (used >= limit) return NextResponse.json({ error: member ? t('You have asked Yukt {n} questions today. She will be back tomorrow morning.', { n: limit }) : t('You have used today’s {n} free questions. Members can ask up to {m} a day.', { n: limit, m: s.member_daily }), upgrade: !member, left: 0 }, { status: 429 })
  const lang = isYuktLang(b.ylang) ? b.ylang : getLang()
  const started = Date.now()
  try {
    const r = await askYukt(history, { email: u.email, lang, name: u.name?.split(' ')[0], webSearch: s.web_search, extra: s.extra_rules })
    const log = await YuktLog.create({ email: u.email, q: q.content.slice(0, 1000), a: r.text.slice(0, 4000), tools: r.tools, lang, voice: !!b.voice, ms: Date.now() - started, provider: r.provider, day: istDay() })
    return NextResponse.json({ id: String(log._id), text: r.text, links: r.links, sources: r.sources, left: Math.max(0, limit - used - 1) })
  } catch (e) {
    await YuktLog.create({ email: u.email, q: q.content.slice(0, 1000), lang, voice: !!b.voice, ms: Date.now() - started, ok: false, day: istDay() }).catch(() => {})
    return NextResponse.json({ error: t('Yukt could not answer just now. Please try again in a minute.') }, { status: 502 })
  }
}

// PATCH {id, rating: 1|-1, feedback?}: the user rates one answer.
export async function PATCH(req: NextRequest) {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: 'Sign in' }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  if (![1, -1].includes(b.rating) || !/^[a-f0-9]{24}$/.test(String(b.id || ''))) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  await connectDB()
  const set: any = { rating: b.rating, feedback: String(b.feedback || '').slice(0, 500) }
  if (b.rating === -1) set.review = 'new'
  const r = await YuktLog.updateOne({ _id: b.id, email: u.email }, { $set: set })
  return NextResponse.json({ ok: r.matchedCount === 1 })
}
