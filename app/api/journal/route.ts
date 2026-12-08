import { NextRequest, NextResponse } from 'next/server'
import { getT } from '@/lib/i18n/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { JournalEntry, User } from '@/models'
import { awardKarma } from '@/lib/karmaServer'
import { istDay } from '@/lib/karma'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: getT()('Auth required') }, { status: 401 })

  await connectDB()
  const entries = await JournalEntry.find({ user_id: session.user.id })
    .sort({ visit_date: -1 })
    .lean() as any

  return NextResponse.json({ data: entries.map((e: any) => ({ ...e, id: e._id.toString() })) })
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: getT()('Auth required') }, { status: 401 })

  await connectDB()
  const body = await req.json()

  const entry = await JournalEntry.create({ ...body, user_id: session.user.id })

  // Increment temples_visited counter on user profile
  await User.findByIdAndUpdate(session.user.id, { $inc: { temples_visited: 1 } })

  // One journal award per day, however many entries are added.
  const karma = await awardKarma(session.user.email, 'journal_entry', istDay())
  return NextResponse.json({ data: { ...entry.toObject(), id: entry._id.toString() }, karma })
}

export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: getT()('Auth required') }, { status: 401 })

  await connectDB()
  const { id } = await req.json()

  await JournalEntry.findOneAndDelete({ _id: id, user_id: session.user.id })
  await User.findByIdAndUpdate(session.user.id, { $inc: { temples_visited: -1 } })

  return NextResponse.json({ success: true })
}
