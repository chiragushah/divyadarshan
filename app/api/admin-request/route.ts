import { NextRequest, NextResponse } from 'next/server'
import { getT } from '@/lib/i18n/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import connectDB from '@/lib/mongodb/connect'
import { AdminRequest } from '@/models/AdminRequest'
import { AdminSession } from '@/models'

// Approving organisers and listing every request is for the admin portal only (admin_token cookie).
async function isAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value
  if (!token) return false
  return !!(await (AdminSession as any).findOne({ token, expires_at: { $gt: new Date() } }))
}
export const dynamic = 'force-dynamic'

// GET — list all requests (admin only) or check own status
export async function GET(req: NextRequest) {
  await connectDB()
  const { searchParams } = new URL(req.url)
  const mine = searchParams.get('mine')

  if (!mine) {
    if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
    const requests = await (AdminRequest as any).find().sort({ createdAt: -1 }).lean()
    return NextResponse.json({ requests })
  }

  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: getT()('Login required') }, { status: 401 })
  if (mine) {
    const request = await AdminRequest.findOne({ user_email: session.user.email }).lean()
    return NextResponse.json({ request })
  }

  // All requests — for super admin
  const requests = await AdminRequest.find().sort({ createdAt: -1 }).lean()
  return NextResponse.json({ requests })
}

// POST — submit a request
export async function POST(req: NextRequest) {
  await connectDB()
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: getT()('Login required') }, { status: 401 })

  const body = await req.json()
  const { reason, organisation } = body

  if (!reason?.trim()) return NextResponse.json({ error: getT()('Reason is required') }, { status: 400 })

  // Check if already submitted
  const existing = await AdminRequest.findOne({ user_email: session.user.email })
  if (existing) {
    return NextResponse.json({ error: getT()('You have already submitted a request'), request: existing }, { status: 400 })
  }

  const request = await AdminRequest.create({
    user_email: session.user.email,
    user_name: session.user.name || '',
    reason,
    organisation,
    status: 'pending',
  })

  return NextResponse.json({ request })
}

// PATCH — approve or reject (admin only)
export async function PATCH(req: NextRequest) {
  await connectDB()
  if (!(await isAdmin(req))) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })

  // The admin dashboard sends { id, status }; older callers sent { requestId, action }.
  const b = await req.json().catch(() => ({}))
  const requestId = b.requestId || b.id
  const action = b.action || b.status
  if (!['approved', 'rejected'].includes(action)) return NextResponse.json({ error: getT()('Invalid action') }, { status: 400 })

  const request = await AdminRequest.findByIdAndUpdate(requestId, {
    status: action,
    reviewed_by: 'admin',
    reviewed_at: new Date(),
  }, { new: true })

  return NextResponse.json({ request })
}
