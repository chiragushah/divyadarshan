'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Bot, HandHeart, Landmark, MapPin, Wallet } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

export default function OfflinePage() {
  const t = useT()
  const [cachedPages, setCachedPages] = useState<{ path: string; title: string }[]>([])
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // Pages saved by the service worker while online (public/sw.js, cache "divyadarshanam-v3-pages"), newest first,
    // each labelled with its own page title.
    if (!('caches' in window)) { setChecking(false); return }
    caches.open('divyadarshanam-v3-pages').then(async cache => {
      const keys = [...(await cache.keys())].reverse()
      const rows = await Promise.all(keys.map(async k => {
        const path = new URL(k.url).pathname
        if (path === '/offline' || path === '/') return null
        let title = path
        try { const html = await (await cache.match(k))!.text(); const m = html.match(/<title[^>]*>([^<]+)<\/title>/i); if (m) title = m[1].replace(/\s*\|\s*DivyaDarshanam\s*$/, '').replace(/&amp;/g, '&').trim() } catch {}
        return { path, title }
      }))
      setCachedPages(rows.filter(Boolean).slice(0, 40) as { path: string; title: string }[])
    }).catch(() => {}).finally(() => setChecking(false))
  }, [])

  const PAGE_LABELS: Record<string, { icon: JSX.Element; label: string }> = {
    '/explore':      { icon: <Landmark size={18}/>,  label: 'Temple Directory' },
    '/plan':         { icon: <Bot size={18}/>,       label: 'AI Yatra Planner' },
    '/manifest':     { icon: <HandHeart size={18}/>, label: 'Manifest' },
    '/yatra/goals':  { icon: <Wallet size={18}/>,    label: 'Savings Goals' },
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20, background: '#FDFAF6', padding: 24, textAlign: 'center' }}>
      
      <Landmark size={64} color="#8B1A1A" />
      
      <div>
        <h1 style={{ fontSize: 28, color: '#8B1A1A', fontFamily: "'Cormorant Garamond', serif", marginBottom: 8 }}>
          {t('You are offline')}
        </h1>
        <p style={{ color: '#6B5B4E', maxWidth: 340, lineHeight: 1.7, margin: '0 auto' }}>
          {t('No internet connection. Your previously visited pages are still available below.')}
        </p>
      </div>

      {/* Cached pages available offline */}
      {!checking && cachedPages.length > 0 && (
        <div style={{ width: '100%', maxWidth: 360 }}>
          <p style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: '#A89B8C', marginBottom: 10 }}>
            {t('Available offline')}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {cachedPages.map(({ path: p, title }) => (
              <Link key={p} href={p}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 10, background: 'white', border: '1.5px solid #E8E0D4', textDecoration: 'none', color: '#1A1A1A', fontSize: 14, fontWeight: 500 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center' }}>{PAGE_LABELS[p]?.icon || (p.startsWith('/temple/') ? <Landmark size={18}/> : <MapPin size={18}/>)}</span>
                {PAGE_LABELS[p] ? t(PAGE_LABELS[p].label) : title}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => window.location.reload()}
          style={{ background: '#8B1A1A', color: 'white', border: 'none', borderRadius: 10, padding: '12px 28px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
          {t('Try Again')}
        </button>
        <Link href="/"
          style={{ background: 'white', color: '#8B1A1A', border: '1.5px solid #8B1A1A', borderRadius: 10, padding: '12px 28px', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}>
          {t('Go Home')}
        </Link>
      </div>

      <p style={{ fontSize: 11, color: '#C0B4A8', maxWidth: 300 }}>
        {t('DivyaDarshanam works offline for pages you have visited before. Visit more pages while online to expand offline access.')}
      </p>
    </div>
  )
}
