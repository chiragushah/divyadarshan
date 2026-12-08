import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb/connect'
import { Temple } from '@/models'
import { TEMPLE_TEXT_FIELDS } from '@/lib/i18n/templeFields'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// The English text of every temple, for translation (.github/workflows/i18n-temple-export.yml). Needs CRON_SECRET.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  await connectDB()
  const rows = await (Temple as any).find({}).select(['slug', ...TEMPLE_TEXT_FIELDS].join(' ')).lean()
  return NextResponse.json({ temples: rows.map((t: any) => { const o: any = { slug: t.slug }; for (const f of TEMPLE_TEXT_FIELDS) if (t[f] != null && t[f] !== '') o[f] = t[f]; return o }) })
}
