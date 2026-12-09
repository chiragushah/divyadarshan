import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { YuktSpeak, yuktSettings } from '@/models/Yukt'
import { sessionUser } from '@/lib/shop/server'
import { isMember } from '@/lib/membershipServer'
import { istDay } from '@/lib/karma'
import { cloudVoiceReady, speakAllowance, speechText, synthesise } from '@/lib/yukt/voice'

export const dynamic = 'force-dynamic'
export const maxDuration = 45

// POST {text}: Yukt's answer as audio in her own voice. The page falls back to the device voice on any non-200.
export async function POST(req: NextRequest) {
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: 'Sign in' }, { status: 401 })
  const s = await (async () => { await connectDB(); return yuktSettings() })()
  if (!s.enabled || !s.cloud_voice || !cloudVoiceReady()) return NextResponse.json({ error: 'Voice is not set up' }, { status: 501 })
  const b = await req.json().catch(() => ({}))
  const text = speechText(b.text || '')
  if (text.length < 2) return NextResponse.json({ error: 'Nothing to say' }, { status: 400 })
  const member = await isMember(u.email).catch(() => false)
  const a = await speakAllowance(u.email, member, s)
  if (a.left <= 0) return NextResponse.json({ error: 'Voice limit reached for today', left: 0 }, { status: 429 })
  const r = await synthesise(text)
  if (!r.ok) return NextResponse.json({ error: 'Voice service unavailable' }, { status: 502 })
  await YuktSpeak.updateOne({ email: u.email, day: istDay() }, { $inc: { n: 1 }, $setOnInsert: { createdAt: new Date() } }, { upsert: true }).catch(() => {})
  return new NextResponse(r.audio, { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, no-store', 'X-Voice-Left': String(a.left - 1) } })
}
