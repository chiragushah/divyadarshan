'use client'
import { useState } from 'react'
import { Check, Link2, Share2 } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

/** Share a temple page: the phone's share sheet where available, otherwise WhatsApp and copy-link buttons. */
export default function ShareTemple({ slug, name, city }: { slug: string; name: string; city?: string }) {
  const t = useT()
  const [copied, setCopied] = useState(false)
  const url = `https://divyadarshanam.org/temple/${slug}`
  const text = t('{name}, {city}: timings, how to reach and nearby temples on DivyaDarshanam', { name, city: city || '' })
  const btn: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 10, border: '1.5px solid var(--border, #E8DFD3)', background: '#fff', fontSize: 13, fontWeight: 600, color: 'var(--crimson, #8B1A1A)', cursor: 'pointer', textDecoration: 'none' }
  async function share() {
    try { if (navigator.share) { await navigator.share({ title: name, text, url }); return } } catch { return }
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank', 'noopener')
  }
  async function copy() {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
  }
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <button type="button" onClick={share} style={btn} aria-label={t('Share this temple')}><Share2 size={15} /> {t('Share')}</button>
      <button type="button" onClick={copy} style={btn} aria-live="polite">{copied ? <><Check size={15} /> {t('Link copied')}</> : <><Link2 size={15} /> {t('Copy link')}</>}</button>
    </div>
  )
}
