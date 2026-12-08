'use client'
import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

export default function WhatsAppSubscribe({ cities, defaultCity }: { cities: string[]; defaultCity: string }) {
  const t = useT()
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState(defaultCity)
  const [digest, setDigest] = useState(true)
  const [alerts, setAlerts] = useState(false)
  const [consent, setConsent] = useState(false)
  const [on, setOn] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    fetch('/api/panchang/subscribe').then(r => r.json()).then(j => {
      const s = j.subscription
      if (s) { setOn(true); setPhone(s.phone); setCity(s.city); setDigest(s.digest); setAlerts(s.alerts); setConsent(true) }
    }).catch(() => {})
  }, [])

  const save = async () => {
    setBusy(true); setMsg('')
    const r = await fetch('/api/panchang/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone, city, digest, alerts, consent }) })
    const j = await r.json().catch(() => ({}))
    setBusy(false)
    if (r.ok) { setOn(true); setMsg(t('Saved. You will get WhatsApp messages from the next morning.')) } else setMsg(j.error || t("We couldn't save this right now. Please try again in a few minutes."))
  }
  const stop = async () => {
    setBusy(true)
    await fetch('/api/panchang/subscribe', { method: 'DELETE' })
    setBusy(false); setOn(false); setConsent(false); setMsg(t('Switched off. You can also reply STOP to any message.'))
  }
  const inp: React.CSSProperties = { padding: '9px 12px', borderRadius: 10, border: '1.5px solid var(--ivory3)', fontSize: 14, background: 'white' }

  return (
    <div className="card card-p" style={{ marginBottom: 18 }}>
      <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 4 }}>{t('Get muhurats on WhatsApp')}</h2>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '0 0 12px', lineHeight: 1.55 }}>{t('A morning summary of the day, and optionally an alert when an important muhurat begins (Brahma, Abhijit, Rahu Kaal, best hours).')}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder={t('WhatsApp number, e.g. 9812345678')} inputMode="tel" aria-label={t('WhatsApp number')} style={{ ...inp, flex: '1 1 220px', minWidth: 0 }} />
        <select value={city} onChange={e => setCity(e.target.value)} aria-label={t('City')} style={{ ...inp, flex: '0 1 180px', minWidth: 0, maxWidth: '100%' }}>{cities.map(c => <option key={c} value={c}>{t(c)}</option>)}</select>
      </div>
      <label style={{ display: 'flex', gap: 8, fontSize: 14, marginBottom: 6 }}><input type="checkbox" checked={digest} onChange={e => setDigest(e.target.checked)} /> {t('Morning summary every day')}</label>
      <label style={{ display: 'flex', gap: 8, fontSize: 14, marginBottom: 6 }}><input type="checkbox" checked={alerts} onChange={e => setAlerts(e.target.checked)} /> {t('Alert when a key muhurat begins (a few messages a day)')}</label>
      <label style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--muted)', marginBottom: 12 }}><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} /> {t('I agree to receive these WhatsApp messages from DivyaDarshanam. I can reply STOP at any time.')}</label>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <button onClick={save} disabled={busy || !consent || !phone} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 16px', borderRadius: 100, border: 'none', background: '#166534', color: 'white', fontWeight: 700, fontSize: 13.5, cursor: 'pointer', opacity: busy || !consent || !phone ? 0.5 : 1 }}><MessageCircle size={16} /> {t(on ? 'Update' : 'Turn on')}</button>
        {on && <button onClick={stop} disabled={busy} style={{ background: 'none', border: 'none', color: 'var(--crimson)', fontWeight: 700, fontSize: 13.5, cursor: 'pointer' }}>{t('Turn off')}</button>}
        {msg && <span style={{ fontSize: 13, color: 'var(--muted)' }}>{msg}</span>}
      </div>
    </div>
  )
}
