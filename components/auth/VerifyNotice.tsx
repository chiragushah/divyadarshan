'use client'
import { useEffect, useState } from 'react'
import { MailCheck, Loader2 } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

const INBOX: Record<string, { name: string; url: string }> = {
  'gmail.com': { name: 'Gmail', url: 'https://mail.google.com' },
  'googlemail.com': { name: 'Gmail', url: 'https://mail.google.com' },
  'outlook.com': { name: 'Outlook', url: 'https://outlook.live.com/mail' },
  'hotmail.com': { name: 'Outlook', url: 'https://outlook.live.com/mail' },
  'live.com': { name: 'Outlook', url: 'https://outlook.live.com/mail' },
  'yahoo.com': { name: 'Yahoo Mail', url: 'https://mail.yahoo.com' },
  'yahoo.in': { name: 'Yahoo Mail', url: 'https://mail.yahoo.com' },
  'yahoo.co.in': { name: 'Yahoo Mail', url: 'https://mail.yahoo.com' },
  'rediffmail.com': { name: 'Rediffmail', url: 'https://mail.rediff.com' },
}

/** Puts React nodes where a translated sentence has {placeholders}, so word order can differ by language. */
const rich = (s: string, parts: Record<string, React.ReactNode>) =>
  s.split(/(\{\w+\})/).map((p, i) => { const k = p.slice(1, -1); return p.startsWith('{') && k in parts ? <span key={i}>{parts[k]}</span> : p })

/** "Check your inbox" screen shown after sign-up, and when an unconfirmed account tries to sign in. */
export default function VerifyNotice({ email, initialWait = 60, onBack }: { email: string; initialWait?: number; onBack: () => void }) {
  const t = useT()
  const [wait, setWait] = useState(initialWait)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  useEffect(() => { if (wait <= 0) return; const id = setTimeout(() => setWait(w => w - 1), 1000); return () => clearTimeout(id) }, [wait])
  const inbox = INBOX[(email.split('@')[1] || '').toLowerCase()]

  const resend = async () => {
    setBusy(true); setMsg(null)
    try {
      const r = await fetch('/api/auth/resend', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      const d = await r.json().catch(() => ({}))
      if (r.ok) { setMsg({ ok: true, text: t('A new email is on its way. Please check your inbox and spam folder.') }); setWait(60) }
      else if (r.status === 429 && d.wait) { setWait(d.wait); setMsg({ ok: false, text: t('Please wait {n} seconds before asking again.', { n: d.wait }) }) }
      else setMsg({ ok: false, text: d.error || t('Could not send the email. Please try again shortly.') })
    } catch { setMsg({ ok: false, text: t('Network problem. Please try again.') }) }
    setBusy(false)
  }

  return (
    <div role="status" style={{ textAlign: 'center', padding: '8px 4px' }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#FFF5F0', border: '2px solid #E8C4A0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}><MailCheck size={30} color="#C0570A" /></div>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, fontWeight: 700, color: '#111', marginBottom: 8 }}>{t('Check your inbox')}</h2>
      <p style={{ fontSize: 14, lineHeight: 1.7, color: '#555', marginBottom: 4 }}>{t('We sent a confirmation link to')}</p>
      <p style={{ fontSize: 15, fontWeight: 700, color: '#8B1A1A', wordBreak: 'break-all', marginBottom: 14 }}>{email}</p>
      <ol style={{ textAlign: 'left', fontSize: 13.5, lineHeight: 1.8, color: '#444', background: '#FAFAFA', border: '1px solid #E8E8E8', borderRadius: 12, padding: '12px 14px 12px 32px', margin: '0 0 14px' }}>
        <li>{rich(t('Open the email from {brand}'), { brand: <strong>DivyaDarshanam</strong> })}</li>
        <li>{rich(t('Tap {button}'), { button: <strong>Confirm my email</strong> })}</li>
        <li>{t('Come back here and sign in')}</li>
      </ol>
      {inbox && <a href={inbox.url} target="_blank" rel="noopener noreferrer" style={{ display: 'block', background: '#8B1A1A', color: 'white', fontWeight: 700, fontSize: 14, padding: '11px 16px', borderRadius: 10, textDecoration: 'none', marginBottom: 10 }}>{t('Open {name}', { name: inbox.name })}</a>}
      <p style={{ fontSize: 12.5, color: '#888', lineHeight: 1.6, marginBottom: 12 }}>{rich(t('Not there after a minute? Look in {spam} or {promotions}. The link works for 24 hours.'), { spam: <strong>{t('Spam')}</strong>, promotions: <strong>{t('Promotions')}</strong> })}</p>
      <button onClick={resend} disabled={busy || wait > 0} style={{ width: '100%', padding: '11px 16px', borderRadius: 10, border: '1.5px solid #E8C4A0', background: 'white', color: wait > 0 ? '#aaa' : '#9A4208', fontWeight: 700, fontSize: 14, cursor: busy || wait > 0 ? 'default' : 'pointer', display: 'inline-flex', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
        {busy ? <><Loader2 size={15} className="animate-spin" /> {t('Sending…')}</> : wait > 0 ? t('Resend email in {n}s', { n: wait }) : t('Resend confirmation email')}
      </button>
      {msg && <p role={msg.ok ? 'status' : 'alert'} style={{ fontSize: 13, fontWeight: 600, marginTop: 10, color: msg.ok ? '#15803d' : '#b91c1c' }}>{msg.text}</p>}
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#888', fontSize: 12.5, marginTop: 14, cursor: 'pointer', textDecoration: 'underline' }}>{t('Wrong email? Go back')}</button>
    </div>
  )
}
