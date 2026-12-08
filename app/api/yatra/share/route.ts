import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { SharedPlan } from '@/models/SharedPlan'
import { User } from '@/models'
import { getT } from '@/lib/i18n/server'
import { sendMail } from '@/lib/mailer'

export const dynamic = 'force-dynamic'
const esc = (s: string) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

export async function POST(req: NextRequest) {
  const t = getT()
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: t('Login required') }, { status: 401 })
  const body = await req.json().catch(() => ({}))
  const { from, to, days, pilgrims, mode, deity, itinerary, shared_with_email, message } = body
  if (!itinerary || !shared_with_email) return NextResponse.json({ error: t('Missing required fields') }, { status: 400 })
  const email = String(shared_with_email).trim().toLowerCase()
  if (email === session.user.email.toLowerCase()) return NextResponse.json({ error: t('You cannot share a plan with yourself') }, { status: 400 })
  await connectDB()
  const recipient = await (User as any).findOne({ email }).lean()
  if (!recipient) return NextResponse.json({ error: t('No registered user found with that email') }, { status: 404 })
  const plan = await (SharedPlan as any).create({
    from: String(from || '').slice(0, 120) || '—', to: String(to || '').slice(0, 160) || '—', days, pilgrims, mode, deity,
    itinerary: String(itinerary).slice(0, 60000),
    shared_by: session.user.email, shared_with: email, message: String(message || '').slice(0, 500),
  })
  // Let the recipient know; the plan waits in their inbox either way.
  const sender = session.user.name || session.user.email
  sendMail({
    to: email,
    subject: `${sender} shared a yatra plan with you: ${plan.to}`,
    text: `${sender} shared a ${plan.days}-day yatra plan to ${plan.to} with you on DivyaDarshanam.${plan.message ? `\n\n"${plan.message}"` : ''}\n\nOpen it here: https://divyadarshanam.org/yatra/inbox`,
    html: `<p><strong>${esc(sender)}</strong> shared a ${esc(String(plan.days))}-day yatra plan to <strong>${esc(plan.to)}</strong> with you on DivyaDarshanam.</p>${plan.message ? `<p><em>“${esc(plan.message)}”</em></p>` : ''}<p><a href="https://divyadarshanam.org/yatra/inbox">Open your shared plans</a></p>`,
  }).catch(() => {})
  return NextResponse.json({ success: true, plan_id: plan._id, recipient_name: (recipient as any).name })
}

// GET: plans shared with me (newest first) with the sender's name. ?count=1 returns only the unread count.
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: getT()('Login required') }, { status: 401 })
  await connectDB()
  const me = session.user.email.toLowerCase()
  if (req.nextUrl.searchParams.get('count')) return NextResponse.json({ unread: await (SharedPlan as any).countDocuments({ shared_with: me, read: false }) })
  const plans = await (SharedPlan as any).find({ shared_with: me }).sort({ createdAt: -1 }).limit(100).lean()
  const senders = await (User as any).find({ email: { $in: Array.from(new Set(plans.map((p: any) => p.shared_by))) } }).select('email name').lean()
  const nameOf = new Map(senders.map((u: any) => [u.email, u.name]))
  return NextResponse.json({ plans: plans.map((p: any) => ({ ...p, _id: String(p._id), sender_name: nameOf.get(p.shared_by) || p.shared_by })) })
}

// PATCH {id, read}: mark one plan read or unread.
export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: getT()('Login required') }, { status: 401 })
  const b = await req.json().catch(() => ({}))
  await connectDB()
  await (SharedPlan as any).updateOne({ _id: b.id, shared_with: session.user.email.toLowerCase() }, { $set: { read: b.read !== false } })
  return NextResponse.json({ ok: true })
}

// DELETE ?id=: remove a plan from my inbox.
export async function DELETE(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: getT()('Login required') }, { status: 401 })
  await connectDB()
  await (SharedPlan as any).deleteOne({ _id: req.nextUrl.searchParams.get('id'), shared_with: session.user.email.toLowerCase() })
  return NextResponse.json({ ok: true })
}
