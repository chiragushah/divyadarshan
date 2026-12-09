'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { X, Maximize2 } from 'lucide-react'
import Link from 'next/link'
import { useT } from '@/lib/i18n/client'
import YuktChat, { YuktAvatar } from './YuktChat'

/** The floating "Ask Yukt" button and chat panel on signed-in pages. */
export default function YuktLauncher() {
  const t = useT()
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [ok, setOk] = useState(false)
  useEffect(() => { fetch('/api/yukt').then(r => r.json()).then(j => setOk(!!j.signedIn && j.enabled !== false)).catch(() => {}) }, [])
  useEffect(() => { const f = () => setOpen(true); window.addEventListener('open-yukt', f); return () => window.removeEventListener('open-yukt', f) }, [])
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [open])
  if (!ok || path?.startsWith('/yukt') || path?.startsWith('/admin')) return null
  return (
    <>
      {!open && (
        <button type="button" onClick={() => setOpen(true)} aria-label={t('Ask Yukt')}
          style={{ position: 'fixed', left: 18, bottom: 22, zIndex: 997, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px 6px 6px', borderRadius: 100, border: '2px solid #fff', background: 'linear-gradient(135deg,#9B2A12,#C0570A)', color: '#fff', fontWeight: 800, fontSize: 14.5, boxShadow: '0 8px 24px #7A2E0E55', cursor: 'pointer' }}>
          <YuktAvatar size={38} /> {t('Ask Yukt')}
        </button>
      )}
      {open && (
        <div role="dialog" aria-label={t('Yukt')} className="yukt-panel"
          style={{ position: 'fixed', left: 18, bottom: 18, zIndex: 1000, width: 'min(400px, calc(100vw - 24px))', height: 'min(640px, calc(100vh - 100px))', borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 60px #2B1A1255', border: '1px solid #F0E2CF', display: 'flex', flexDirection: 'column', background: '#FFFBF5' }}>
          <div style={{ flex: 1, minHeight: 0 }}><YuktChat compact actions={<>
            <Link href="/yukt" title={t('Open full screen')} onClick={() => setOpen(false)} style={{ width: 32, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#8B1A1A' }}><Maximize2 size={16} /></Link>
            <button type="button" onClick={() => { try { window.speechSynthesis?.cancel() } catch {}; setOpen(false) }} aria-label={t('Close')} style={{ width: 32, height: 36, border: 'none', background: 'transparent', color: '#8B1A1A', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><X size={19} /></button>
          </>} /></div>
          <style>{`@media (max-width: 520px){ .yukt-panel{ left:0 !important; bottom:0 !important; width:100vw !important; height:100dvh !important; border-radius:0 !important } }`}</style>
        </div>
      )}
    </>
  )
}
