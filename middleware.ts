import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SHOW_STORE } from '@/lib/featureFlags'

const authAttempts = new Map()

function checkAuthRateLimit(ip) {
  const now = Date.now()
  const key = 'auth:' + ip
  const entry = authAttempts.get(key)
  if (!entry || now > entry.resetAt) {
    authAttempts.set(key, { count: 1, resetAt: now + 15 * 60000 })
    return true
  }
  if (entry.count >= 20) return false
  entry.count++
  return true
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ?lang=hi / ?lang=en switches the site language (kept in a cookie) and drops the parameter from the address.
  const langParam = request.nextUrl.searchParams.get('lang')
  if (langParam === 'hi' || langParam === 'en') {
    const url = request.nextUrl.clone(); url.searchParams.delete('lang')
    const res = NextResponse.redirect(url)
    res.cookies.set('dd_lang', langParam, { path: '/', maxAge: 31536000, sameSite: 'lax' })
    return res
  }
  // ?ref=CODE is an invite link: remember the code for 30 days (credited after sign-up) and drop it from the address.
  const refParam = request.nextUrl.searchParams.get('ref')
  if (refParam && /^[A-Za-z0-9]{4,12}$/.test(refParam)) {
    const url = request.nextUrl.clone(); url.searchParams.delete('ref')
    const res = NextResponse.redirect(url)
    res.cookies.set('dd_ref', refParam.toUpperCase(), { path: '/', maxAge: 30 * 86400, sameSite: 'lax' })
    return res
  }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'

  // Block path traversal attacks
  if (pathname.includes('..') || pathname.includes('%2e%2e')) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  // Block known scanning tools
  const ua = request.headers.get('user-agent') || ''
  if (/sqlmap|nikto|nmap|masscan|zgrab/i.test(ua)) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  // Rate limit auth routes
  if (pathname.startsWith('/auth/') || pathname.startsWith('/api/auth/signin')) {
    if (!checkAuthRateLimit(ip)) {
      return new NextResponse(
        JSON.stringify({ error: 'Too many attempts. Please wait 15 minutes.' }),
        { status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': '900' } }
      )
    }
  }

  // Pooja Store is hidden while SHOW_STORE is off; the admin can still open it for demos.
  if (!SHOW_STORE && /^\/(shop|vendor)(\/|$)|^\/api\/shop(\/|$)/.test(pathname) && !request.cookies.get('admin_token')) {
    if (pathname.startsWith('/api/')) return NextResponse.json({ error: 'Not available' }, { status: 404 })
    return NextResponse.redirect(new URL('/karma', request.url))
  }

  // Admin routes
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin-request')) {
    if (pathname === '/admin') return NextResponse.next()
    const adminToken = request.cookies.get('admin_token')?.value
    if (!adminToken) return NextResponse.redirect(new URL('/admin', request.url))
    return NextResponse.next()
  }

  // Always public
  // Allow public pages
  const PUBLIC_PAGES = ['/about', '/team', '/stories', '/contact', '/volunteer', '/privacy', '/terms', '/offline', '/features']
  if (PUBLIC_PAGES.includes(pathname)) return NextResponse.next()
  // Temple pages: signed-out visitors get a short public preview (the page itself decides what to show).
  if (pathname.startsWith('/temple/')) return NextResponse.next()

  const PUBLIC = ['/auth/', '/api/auth', '/api/analytics', '/api/admin', '/api/health', '/api/stats',
    '/go/', '/api/announcement', '/api/panchang', '/api/whatsapp', '/api/temples', '/api/nearby', '/api/image-proxy', '/api/alerts', '/api/cron', '/api/geocode']
  if (PUBLIC.some(p => pathname.startsWith(p))) return NextResponse.next()

  // Get session token
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })

  // Landing page
  if (pathname === '/') {
    if (token) return NextResponse.redirect(new URL('/explore', request.url))
    return NextResponse.next()
  }

  // All other pages require login
  if (!token) {
    const signInUrl = new URL('/auth/signin', request.url)
    signInUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(signInUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*|manifest.json|sw.js|icons).*)'],
}