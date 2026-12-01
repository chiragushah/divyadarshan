import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { MuhuratSubscription } from '@/models/MuhuratSubscription'
import { computePanchang, todayIST } from '@/lib/panchang/engine'
import { resolveCity } from '@/components/panchang/panchangUi'
import { digestParams, alertParams, alertEvents } from '@/lib/panchang/templates'
import { sendTemplate, waConfigured, normalisePhone } from '@/lib/whatsapp'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const WINDOW_MIN = 60           // runs every 15 min; slack covers delayed or skipped runs (keys prevent repeats)
const DIGEST_FROM_IST_HOUR = 5  // send the morning digest from 05:00 IST
const DIGEST_UNTIL_IST_HOUR = 11 // and never after 11:59 IST (no "morning" message at night)

// Called every 15 minutes. Optional ?test=<phone> sends one digest + one alert to that number only.
export async function GET(req: NextRequest) {
  if (req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}` || !process.env.CRON_SECRET)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const digestT = process.env.WHATSAPP_TEMPLATE_DIGEST || 'muhurat_daily'
  const alertT = process.env.WHATSAPP_TEMPLATE_ALERT || 'muhurat_alert'
  const now = Date.now()
  const { y, m, d } = todayIST()
  const out = { configured: waConfigured(), digests: 0, alerts: 0, failed: 0, test: false }

  const testPhone = normalisePhone(req.nextUrl.searchParams.get('test') || '')
  if (testPhone) {
    const p = computePanchang(y, m, d, resolveCity('Pune'))
    const evs = alertEvents(p)
    const ev = evs.find(e => e.key === 'abhijit') ?? evs[0]
    if (!ev) return NextResponse.json({ ...out, test: true, digest: await sendTemplate(testPhone, digestT, digestParams(p)), alert: null })
    const r1 = await sendTemplate(testPhone, digestT, digestParams(p))
    const r2 = await sendTemplate(testPhone, alertT, alertParams(p, ev.label, ev.start, ev.end, ev.rating, ev.goodFor))
    return NextResponse.json({ ...out, test: true, digest: r1, alert: r2 })
  }

  await connectDB()
  const istHour = new Date(now + 5.5 * 3600e3).getUTCHours()
  const subs = await MuhuratSubscription.find({ active: true, $or: [{ digest: true }, { alerts: true }] })
  const cache = new Map<string, ReturnType<typeof computePanchang>>()

  for (const s of subs) {
    const p = cache.get(s.city) ?? computePanchang(y, m, d, resolveCity(s.city))
    cache.set(s.city, p)
    const dayKey = p.dateKey
    let keys: string[] = (s.sent_alert_keys || []).filter((k: string) => k.startsWith(dayKey))
    let err = ''

    if (s.digest && s.last_digest_date !== dayKey && istHour >= DIGEST_FROM_IST_HOUR && istHour <= DIGEST_UNTIL_IST_HOUR) {
      const r = await sendTemplate(s.phone, digestT, digestParams(p))
      if (r.ok) { s.last_digest_date = dayKey; out.digests++ } else { out.failed++; err = r.error || 'send failed' }
    }
    if (s.alerts) {
      for (const ev of alertEvents(p)) {
        const key = `${dayKey}:${ev.key}`
        if (keys.includes(key)) continue
        const t = Date.parse(ev.start)
        if (t > now || t <= now - WINDOW_MIN * 60e3) continue
        if (t < new Date(s.consent_at).getTime()) continue  // nothing from before they opted in
        const r = await sendTemplate(s.phone, alertT, alertParams(p, ev.label, ev.start, ev.end, ev.rating, ev.goodFor))
        if (r.ok) { keys.push(key); out.alerts++ } else { out.failed++; err = r.error || 'send failed' }
      }
    }
    s.sent_alert_keys = keys
    s.last_error = err
    try { await s.save() } catch { out.failed++ }   // one bad record must not stop the rest
  }
  return NextResponse.json(out)
}
