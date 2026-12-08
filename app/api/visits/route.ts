import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import connectDB from '@/lib/mongodb/connect'
import { VerifiedVisit } from '@/models'
import { awardKarma } from '@/lib/karmaServer'
import { getT } from '@/lib/i18n/server'
export const dynamic = 'force-dynamic'
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
    if (!token?.email) return NextResponse.json({ error: getT()('Please sign in first.') }, { status: 401 })
    await connectDB()
    const visit = await VerifiedVisit.findOneAndUpdate(
      { user_email: token.email, temple_slug: body.temple_slug },
      { ...body, user_id: token.sub, user_email: token.email },
      { upsert: true, new: true }
    )
    const karma = await awardKarma(token.email, 'temple_visit', body.temple_slug)
    return NextResponse.json({ success: true, visit, karma })
  } catch(err: any) {
    console.error('Visit save failed:', err)
    return NextResponse.json({ error: getT()('Something went wrong. Please try again.') }, { status: 500 })
  }
}
export async function GET(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
  if (!token?.email) return NextResponse.json({ visits: [] })
  await connectDB()
  const { searchParams } = new URL(req.url)
  const slug = searchParams.get('slug')
  const query: any = { user_email: token.email }
  if (slug) query.temple_slug = slug
  const visits = await VerifiedVisit.find(query).lean()
  return NextResponse.json({ visits })
}
