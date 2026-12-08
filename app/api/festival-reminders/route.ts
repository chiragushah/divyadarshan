import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { FestivalReminder } from '@/models/FestivalReminder'
import { getFestival } from '@/lib/data/festivals'
import { getT } from '@/lib/i18n/server'
import { reminderAllowance } from '@/lib/membershipServer'

export const dynamic = 'force-dynamic'

async function who() {
  const s = await getServerSession(authOptions)
  const email = s?.user?.email?.toLowerCase()
  return email ? { email, id: (s?.user as any)?.id || '' } : null
}

// Your festival reminders
export async function GET() {
  const u = await who()
  if (!u) return NextResponse.json({ reminders: [] })
  await connectDB()
  const reminders = await (FestivalReminder as any).find({ user_email: u.email }).select('festival_slug days_before').lean()
  return NextResponse.json({ reminders: reminders.map((r: any) => ({ slug: r.festival_slug, days: r.days_before })) })
}

// Set or change a reminder: { slug, days }
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await who()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  const slug = String(b.slug || '')
  if (!getFestival(slug)) return NextResponse.json({ error: t('Unknown festival') }, { status: 400 })
  const days = Math.round(Number(b.days))
  if (![0, 1, 3, 7, 14].includes(days)) return NextResponse.json({ error: t('Choose the day itself, or 1, 3, 7 or 14 days before') }, { status: 400 })
  await connectDB()
  const allowed = await reminderAllowance(u.email)
  if (Number.isFinite(allowed)) {
    const others = await (FestivalReminder as any).countDocuments({ user_email: u.email, festival_slug: { $ne: slug } })
    if (others >= allowed) return NextResponse.json({ error: t('Free accounts can set reminders for {n} festivals. Members can set as many as they like.', { n: allowed }), upgrade: true }, { status: 402 })
  }
  await (FestivalReminder as any).findOneAndUpdate(
    { user_email: u.email, festival_slug: slug },
    { user_email: u.email, user_id: u.id, festival_slug: slug, days_before: days, last_sent_for: '' },
    { upsert: true },
  )
  return NextResponse.json({ ok: true, slug, days })
}

export async function DELETE(req: NextRequest) {
  const t = getT()
  const u = await who()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  await connectDB()
  await (FestivalReminder as any).deleteOne({ user_email: u.email, festival_slug: String(b.slug || '') })
  return NextResponse.json({ ok: true })
}
