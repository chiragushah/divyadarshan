import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import connectDB from '@/lib/mongodb/connect'
import { FestivalReminder } from '@/models/FestivalReminder'
import { getFestival } from '@/lib/data/festivals'
import { nextOccurrence } from '@/lib/festivalDates'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

const esc = (s: string) => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string))

// Runs once a day (see vercel.json). Emails people whose festival is now `days_before` days away (or closer, if a run was missed).
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }
  const user = process.env.SMTP_USER || process.env.EMAIL_FROM
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASSWORD
  if (!user || !pass) return NextResponse.json({ skipped: 'Email (SMTP) is not configured' })

  await connectDB()
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: { user, pass },
  })

  const rows = await (FestivalReminder as any).find({}).lean() as any[]
  let sent = 0, due = 0
  for (const r of rows) {
    const f = getFestival(r.festival_slug)
    const occ = f && nextOccurrence(f)
    if (!f || !occ) continue
    const key = occ.date.toISOString().slice(0, 10)
    if (occ.daysAway < 0 || occ.daysAway > r.days_before || r.last_sent_for === key) continue
    due++
    const when = occ.daysAway === 0 ? 'today' : occ.daysAway === 1 ? 'tomorrow' : `in ${occ.daysAway} days`
    const steps = (f.ritualSteps || []).slice(0, 5)
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">
      <div style="background:#8B1A1A;color:#fff;padding:22px 26px;border-radius:14px 14px 0 0">
        <div style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.85">Festival reminder</div>
        <div style="font-size:24px;font-family:Georgia,serif;margin-top:4px">${esc(f.name)} is ${when}</div>
        <div style="opacity:.9;font-size:13px;margin-top:4px">${esc(occ.display)}${occ.approx ? ' (date approximate, please confirm locally)' : ''}</div>
      </div>
      <div style="border:1px solid #eee;border-top:0;padding:22px 26px;border-radius:0 0 14px 14px;font-size:14px;color:#333;line-height:1.6">
        ${f.greeting ? `<p style="font-size:16px;color:#8B1A1A;font-weight:bold">${esc(f.greeting)}</p>` : ''}
        ${steps.length ? `<p style="font-weight:bold;margin:14px 0 6px">How it is observed</p>` + steps.map(s => `<div>• ${s.when ? `<strong>${esc(s.when)}:</strong> ` : ''}${esc(s.step)}</div>`).join('') : ''}
        ${f.prasad?.length ? `<p style="font-weight:bold;margin:14px 0 6px">Prasad</p><div>${esc(f.prasad.slice(0, 4).join(', '))}</div>` : ''}
        <p style="margin-top:22px"><a href="https://divyadarshanam.org/festivals/${esc(f.slug)}" style="background:#8B1A1A;color:#fff;text-decoration:none;padding:10px 18px;border-radius:100px;font-size:14px">Open the full festival guide</a></p>
        <p style="font-size:12px;color:#888;margin-top:20px">You set this reminder on divyadarshanam.org. To stop it, open the festival page and tap “Remove reminder”.</p>
      </div></div>`
    try {
      await transporter.sendMail({ from: `"DivyaDarshanam" <${user}>`, to: r.user_email, subject: `${f.name} is ${when}`, html })
      await (FestivalReminder as any).updateOne({ _id: r._id }, { last_sent_for: key })
      sent++
    } catch (e) {
      console.error('festival reminder email failed', r.user_email, e)
    }
  }
  return NextResponse.json({ reminders: rows.length, due, sent })
}
