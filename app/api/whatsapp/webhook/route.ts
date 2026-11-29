import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import connectDB from '@/lib/mongodb/connect'
import { MuhuratSubscription } from '@/models/MuhuratSubscription'

export const dynamic = 'force-dynamic'

// Meta verification handshake (set WHATSAPP_VERIFY_TOKEN to any string you choose, and paste it in Meta's webhook setup).
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams
  if (q.get('hub.mode') === 'subscribe' && process.env.WHATSAPP_VERIFY_TOKEN && q.get('hub.verify_token') === process.env.WHATSAPP_VERIFY_TOKEN)
    return new NextResponse(q.get('hub.challenge') || '', { status: 200 })
  return new NextResponse('Forbidden', { status: 403 })
}

// Inbound messages: STOP / UNSUBSCRIBE switches the number off. Signature checked with WHATSAPP_APP_SECRET.
export async function POST(req: NextRequest) {
  const raw = await req.text()
  const secret = process.env.WHATSAPP_APP_SECRET
  if (!secret) return new NextResponse('Not configured', { status: 503 })
  const sig = (req.headers.get('x-hub-signature-256') || '').replace('sha256=', '')
  const want = crypto.createHmac('sha256', secret).update(raw).digest('hex')
  if (sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return new NextResponse('Bad signature', { status: 401 })
  try {
    const j = JSON.parse(raw)
    const msgs = (j.entry || []).flatMap((e: any) => (e.changes || []).flatMap((c: any) => c.value?.messages || []))
    await connectDB()
    for (const m of msgs) {
      const text = String(m.text?.body || m.button?.text || '').trim().toLowerCase()
      if (['stop', 'unsubscribe', 'stop alerts', 'cancel'].includes(text) && m.from)
        await MuhuratSubscription.updateMany({ phone: String(m.from) }, { $set: { active: false } })
    }
  } catch { /* ignore malformed payloads */ }
  return NextResponse.json({ ok: true })
}
