import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { Sankalp } from '@/models/Sankalp'
import { awardKarma } from '@/lib/karmaServer'
import { istDay } from '@/lib/karma'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const t = getT()
  try {
    const session = await getServerSession(authOptions)
    const body = await req.json()
    if (!body.intention || !body.deity) {
      return NextResponse.json({ error: t('Intention and deity are required') }, { status: 400 })
    }
    await connectDB()
    const str = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n)
    const sankalp = await (Sankalp as any).create({
      intention: str(body.intention, 2000), deity: str(body.deity, 80), category: str(body.category, 80), timeline: str(body.timeline, 80),
      temple_slug: str(body.temple_slug, 120), temple_name: str(body.temple_name, 160), gratitude_yatra: !!body.gratitude_yatra,
      privacy: ['private', 'anonymous', 'public'].includes(body.privacy) ? body.privacy : 'private',
      user_id: session?.user?.id,
      user_email: session?.user?.email || '',
      user_name: session?.user?.name || 'Anonymous Pilgrim',
    })
    const karma = await awardKarma(session?.user?.email, 'sankalp', istDay())   // once a day
    return NextResponse.json({ success: true, id: sankalp._id, karma })
  } catch(e) {
    return NextResponse.json({ error: t('Something went wrong') }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const t = getT()
  await connectDB()
  const { searchParams } = new URL(req.url)
  const type = searchParams.get('type')
  const session = await getServerSession(authOptions)

  if (type === 'mine' && session?.user?.email) {
    const sankalpas = await Sankalp.find({ user_email: session.user.email }).sort({ createdAt: -1 }).lean()
    return NextResponse.json({ sankalpas })
  }

  // Only these fields leave the server for shared Sankalpas; anonymous ones carry no name.
  const pub = (s: any) => ({ _id: String(s._id), intention: s.intention, deity: s.deity, category: s.category, timeline: s.timeline, temple_slug: s.temple_slug, temple_name: s.temple_name,
    gratitude_yatra: s.gratitude_yatra, status: s.status, fulfilled_note: s.status === 'fulfilled' ? s.fulfilled_note : '', fulfilled_at: s.fulfilled_at, createdAt: s.createdAt,
    prayers: s.prayers || 0, user_name: s.privacy === 'anonymous' ? t('A Pilgrim') : String(s.user_name || t('A Pilgrim')).split(' ')[0] })
  const shown = { privacy: { $in: ['anonymous', 'public'] }, status: { $in: ['active', 'fulfilled'] }, hidden: { $ne: true } }

  if (type === 'temple') {
    const slug = searchParams.get('slug')
    const sankalpas = await (Sankalp as any).find({ ...shown, temple_slug: slug, status: 'active' }).sort({ createdAt: -1 }).limit(20).lean()
    return NextResponse.json({ sankalpas: sankalpas.map(pub) })
  }

  // Public wall: newest first, optionally one deity or only fulfilled ones; paged by ?before=<ISO date>.
  const q: any = { ...shown }
  const deity = searchParams.get('deity'); if (deity) q.deity = deity
  if (searchParams.get('fulfilled')) q.status = 'fulfilled'
  const before = searchParams.get('before'); if (before && !isNaN(Date.parse(before))) q.createdAt = { $lt: new Date(before) }
  const sankalpas = await (Sankalp as any).find(q).sort({ createdAt: -1 }).limit(30).lean()
  return NextResponse.json({ sankalpas: sankalpas.map(pub) })
}

export async function PATCH(req: NextRequest) {
  const t = getT()
  const { id, status, fulfilled_note, action } = await req.json()
  // Readers of the Sankalp wall: "I prayed for this" and "Report". Anyone may do these; the browser limits repeats.
  if (action === 'pray' || action === 'report') {
    await connectDB()
    const inc = action === 'pray' ? { prayers: 1 } : { reports: 1 }
    const s = await (Sankalp as any).findOneAndUpdate({ _id: id, privacy: { $in: ['anonymous', 'public'] } }, { $inc: inc }, { new: true }).lean()
    if (s && action === 'report' && (s.reports || 0) >= 3) await (Sankalp as any).updateOne({ _id: id }, { $set: { hidden: true } })
    return NextResponse.json({ ok: true, prayers: s?.prayers || 0 })
  }
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: t('Not authenticated') }, { status: 401 })
  await connectDB()
  if (!['active', 'fulfilled', 'released'].includes(status)) return NextResponse.json({ error: t('Something went wrong') }, { status: 400 })
  await (Sankalp as any).updateOne(
    { _id: id, user_email: session.user.email },
    { status, fulfilled_note: String(fulfilled_note || '').slice(0, 1000), ...(status === 'fulfilled' ? { fulfilled_at: new Date() } : {}) }
  )
  return NextResponse.json({ success: true })
}
