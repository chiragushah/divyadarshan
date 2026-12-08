import { NextRequest, NextResponse } from 'next/server'
import { put } from '@vercel/blob'
import crypto from 'crypto'
import { sessionUser, myVendor } from '@/lib/shop/server'
import { getT } from '@/lib/i18n/server'

export const dynamic = 'force-dynamic'
const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

// Product photo upload for sellers: JPG, PNG or WebP up to 3 MB, stored in Vercel Blob.
export async function POST(req: NextRequest) {
  const t = getT()
  const u = await sessionUser()
  if (!u) return NextResponse.json({ error: t('Please sign in') }, { status: 401 })
  const v = await myVendor(u.email)
  if (!v || !['approved', 'pending'].includes(v.status)) return NextResponse.json({ error: t('Your seller account is not active.') }, { status: 403 })
  if (!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ error: t('Photo upload is not set up yet. Paste a photo link instead.') }, { status: 503 })
  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File)) return NextResponse.json({ error: t('Choose a photo to upload.') }, { status: 400 })
  const ext = TYPES[file.type]
  if (!ext) return NextResponse.json({ error: t('Use a JPG, PNG or WebP photo.') }, { status: 400 })
  if (file.size > 3 * 1024 * 1024) return NextResponse.json({ error: t('The photo must be 3 MB or smaller.') }, { status: 400 })
  const blob = await put(`shop/${v.slug}/${crypto.randomBytes(6).toString('hex')}.${ext}`, file, { access: 'public', contentType: file.type })
  return NextResponse.json({ url: blob.url })
}
