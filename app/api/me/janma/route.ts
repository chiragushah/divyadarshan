import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { User } from '@/models/User'
import { janmaFromBirth, rashisForNak } from '@/lib/panchang/personal'
import { hasPerk } from '@/lib/membershipServer'

export const dynamic = 'force-dynamic'

async function email() {
  const s = await getServerSession(authOptions)
  return s?.user?.email?.toLowerCase() || null
}

export async function GET() {
  const e = await email()
  if (!e) return NextResponse.json({ janma: null })
  if (!(await hasPerk(e))) return NextResponse.json({ janma: null, locked: true })   // a member benefit once membership is on sale
  await connectDB()
  const u = await (User as any).findOne({ email: e }).select('janma').lean()
  const j = u?.janma
  return NextResponse.json({ janma: j && j.nak != null && j.rashi != null ? { nak: j.nak, rashi: j.rashi } : null })
}

// Either { date: 'YYYY-MM-DD', time: 'HH:MM', utcOffsetMin? } (worked out here, then thrown away) or { nak, rashi } chosen directly.
export async function POST(req: NextRequest) {
  const e = await email()
  if (!e) return NextResponse.json({ error: 'Please sign in' }, { status: 401 })
  if (!(await hasPerk(e))) return NextResponse.json({ error: 'The personal panchang is a member benefit.', upgrade: true }, { status: 402 })
  const b = await req.json().catch(() => ({}))
  let j: { nak: number; rashi: number } | null = null
  if (b.date && b.time) {
    const off = b.utcOffsetMin == null ? 330 : Math.round(Number(b.utcOffsetMin))
    if (!(off >= -720 && off <= 840)) return NextResponse.json({ error: 'Time zone looks wrong' }, { status: 400 })
    j = janmaFromBirth(String(b.date), String(b.time), off)
    if (!j) return NextResponse.json({ error: 'Please enter a valid birth date and time' }, { status: 400 })
  } else {
    const nak = Math.round(Number(b.nak)), rashi = Math.round(Number(b.rashi))
    if (!(nak >= 0 && nak <= 26) || !rashisForNak(nak).includes(rashi)) return NextResponse.json({ error: 'That nakshatra and rashi do not go together' }, { status: 400 })
    j = { nak, rashi }
  }
  await connectDB()
  await (User as any).updateOne({ email: e }, { $set: { janma: j } })
  return NextResponse.json({ janma: j })
}

export async function DELETE() {
  const e = await email()
  if (!e) return NextResponse.json({ error: 'Please sign in' }, { status: 401 })
  await connectDB()
  await (User as any).updateOne({ email: e }, { $unset: { janma: 1 } })
  return NextResponse.json({ ok: true })
}
