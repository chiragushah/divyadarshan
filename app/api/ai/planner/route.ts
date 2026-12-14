import { vegOnly } from '@/lib/ai/vegOnly'
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import { routeAI, SYSTEM_PROMPTS } from '@/lib/ai/router'
import connectDB from '@/lib/mongodb/connect'
import { AIUsageLog } from '@/models'
import { getT, getLang } from '@/lib/i18n/server'
import { aiPlanAllowance } from '@/lib/membershipServer'
export const dynamic = 'force-dynamic'

export const maxDuration = 60   // detailed hour-by-hour plans take longer to write

export async function POST(req: NextRequest) {
  const start = Date.now()
  const session = await getServerSession(authOptions)
  const body = await req.json()
  const lang = getLang()
  const t = getT()

  // Fixed: match exact field names sent by the planner form
  const { from, to, mode, days, pilgrims, deity, notes, from_state, country, is_international } = body
  const clip = (v: any, n = 80) => String(v ?? '').replace(/[<>{}\[\]\\]/g, '').trim().slice(0, n)
  const startPlace = [clip(from), clip(from_state, 60), is_international ? clip(country, 60) : 'India'].filter(Boolean).join(', ')

  // Free accounts get a few AI plans a month; members get more (lib/membership.ts). Off until membership is on sale.
  const allowance = await aiPlanAllowance(session?.user?.email)
  if (!session?.user?.email) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  if (!allowance.ok) return NextResponse.json({
    error: allowance.member ? t('You have used this month’s {n} AI plans. They reset on the 1st.', { n: allowance.limit }) : t('You have used your {n} free AI plans this month. Members plan without limits.', { n: allowance.limit }),
    upgrade: !allowance.member, used: allowance.used, limit: allowance.limit,
  }, { status: 402 })

  const userMessage = `Plan a ${days || 3}-day pilgrimage to ${to} for ${pilgrims || 2} pilgrim(s).
Starting from: ${startPlace}. This may be a small town or village: work out the nearest railway station, bus hub and airport from there, and include the first leg (local transport to that hub) in the plan.
Travel mode: ${mode || 'Mixed'}.
${deity ? `Deity focus: ${deity}.` : ''}
${notes ? `Additional context: ${notes}` : ''}

Follow the format rules in your instructions exactly. Make the plan hour by hour with distances, travel times, the right time to visit each place, nearby temples and must-see places for every day. Include the "Food on the Journey" section for the travel mode(s) used, with packing advice and where to eat or order food on the way (stations for trains, highway stops for buses, airport and on-board for flights). Vegetarian food only.${lang === 'hi' ? `

LANGUAGE: Write the whole answer in simple, everyday Hindi (Devanagari script), as a family would speak it at home. Keep the same structure and markdown formatting. Write each day heading as **दिन 1: [शहर/मंदिर]**, **दिन 2: ...** and so on. Use सुबह/दोपहर/शाम/रात for times, ₹ for money and Western digits (1, 2, 3).` : ''}`

  try {
    const result = await routeAI('planner', SYSTEM_PROMPTS.planner, userMessage, { maxTokens: 7000 })
    const duration_ms = Date.now() - start

    await connectDB()
    await AIUsageLog.create({
      user_id:     session?.user?.id || 'anonymous',
      user_email:  session?.user?.email || '',
      feature:     'planner',
      provider:    result.provider,
      duration_ms,
      destination: to || '',
      success:     true,
    }).catch(() => {})

    return NextResponse.json({ itinerary: vegOnly(result.content), provider: result.provider })

  } catch (err: any) {
    await connectDB()
    await AIUsageLog.create({
      user_id:     session?.user?.id || 'anonymous',
      user_email:  session?.user?.email || '',
      feature:     'planner',
      provider:    'claude',
      duration_ms: Date.now() - start,
      success:     false,
      error_msg:   err.message,
    }).catch(() => {})

    return NextResponse.json({ error: lang === 'hi' ? t('Could not create the itinerary right now. Please try again.') : err.message }, { status: 500 })
  }
}
