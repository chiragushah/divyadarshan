'use client'
import { useState } from 'react'
import { MessageCircle, Copy, Image as ImageIcon, Check } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

export default function SharePanel({ digest, hourly, cardUrl }: { digest: string; hourly: string; cardUrl: string }) {
  const tr = useT()
  const [copied, setCopied] = useState('')
  const wa = (t: string) => `https://wa.me/?text=${encodeURIComponent(t)}`
  const copy = async (id: string, t: string) => {
    try { await navigator.clipboard.writeText(t); setCopied(id); setTimeout(() => setCopied(''), 1800) } catch { /* clipboard blocked */ }
  }
  const btn: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 15px', borderRadius: 100, fontSize: 13.5, fontWeight: 700, cursor: 'pointer', textDecoration: 'none', border: '1.5px solid var(--ivory3)', background: 'white', color: 'var(--ink2)' }
  return (
    <div className="card card-p" style={{ marginBottom: 18 }}>
      <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 4 }}>{tr('Send this day to family')}</h2>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '0 0 12px', lineHeight: 1.55 }}>{tr("Share the day's muhurats on WhatsApp, or save the card as a picture for a status or group.")}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <a href={wa(digest)} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: '#166534', color: 'white', borderColor: '#166534' }}><MessageCircle size={16} /> {tr('Share day on WhatsApp')}</a>
        <a href={wa(hourly)} target="_blank" rel="noopener noreferrer" style={btn}><MessageCircle size={16} /> {tr('Share hour by hour')}</a>
        <button onClick={() => copy('d', digest)} style={btn}>{copied === 'd' ? <Check size={16} /> : <Copy size={16} />} {tr(copied === 'd' ? 'Copied' : 'Copy text')}</button>
        <a href={cardUrl} target="_blank" rel="noopener noreferrer" download style={btn}><ImageIcon size={16} /> {tr('Open picture card')}</a>
      </div>
    </div>
  )
}
