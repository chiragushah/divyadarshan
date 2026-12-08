import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { MuhuratSubscription } from '@/models/MuhuratSubscription'
import { normalisePhone } from '@/lib/whatsapp'
import { resolveCity } from '@/components/panchang/panchangUi'
import { awardKarma } from '@/lib/karmaServer'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const DOWN = () => NextResponse.json({ error: getT()("We couldn't save this right now. Please try again in a few minutes.") }, { status: 503 })
const email = async () => (await getServerSession(authOptions))?.user?.email?.toLowerCase() || null

export async function GET() {
  const e = await email()
  if (!e) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  try {
    await connectDB()
    const sub = await MuhuratSubscription.findOne({ user_email: e, active: true }).lean()
    return NextResponse.json({ subscription: sub })
  } catch { return DOWN() }
}

export async function POST(req: NextRequest) {
  const e = await email()
  if (!e) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  if (b.consent !== true) return NextResponse.json({ error: getT()('Please tick the consent box') }, { status: 400 })
  const phone = normalisePhone(b.phone)
  if (!phone) return NextResponse.json({ error: getT()('Enter a valid WhatsApp number (10 digits for India, or include the country code)') }, { status: 400 })
  const city = resolveCity(String(b.city || '')).name
  try {
    await connectDB()
    const other = await MuhuratSubscription.findOne({ phone, user_email: { $ne: e } }).lean()
    if (other) return NextResponse.json({ error: getT()('That number is already registered to another account') }, { status: 409 })
    await MuhuratSubscription.deleteMany({ user_email: e, phone: { $ne: phone } })
    const sub = await MuhuratSubscription.findOneAndUpdate(
      { phone },
      { $set: { user_email: e, phone, city, digest: b.digest !== false, alerts: b.alerts === true, active: true, consent_at: new Date(), last_error: '' } },
      { upsert: true, new: true },
    ).lean()
      const karma = await awardKarma(e, 'whatsapp_join', 'once')
    return NextResponse.json({ subscription: sub, karma })
  } catch { return DOWN() }
}

export async function DELETE() {
  const e = await email()
  if (!e) return NextResponse.json({ error: getT()('Please sign in') }, { status: 401 })
  try {
    await connectDB()
    await MuhuratSubscription.updateMany({ user_email: e }, { $set: { active: false } })
    return NextResponse.json({ ok: true })
  } catch { return DOWN() }
}
