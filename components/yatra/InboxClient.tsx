'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronUp, Inbox, Loader2, Trash2 } from 'lucide-react'
import ItineraryRenderer from '@/components/ItineraryRenderer'
import { useLang, useT } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'

type Plan = { _id: string; from: string; to: string; days: number; pilgrims: number; mode: string; deity: string; itinerary: string; message: string; read: boolean; createdAt: string; sender_name: string }

export default function InboxClient() {
  const t = useT()
  const lang = useLang()
  const [plans, setPlans] = useState<Plan[] | null>(null)
  const [error, setError] = useState('')
  const [open, setOpen] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/yatra/share').then(r => r.ok ? r.json() : Promise.reject()).then(j => setPlans(j.plans || [])).catch(() => setError(t('Could not load your shared plans. Please try again.')))
  }, [])

  function toggle(p: Plan) {
    setOpen(open === p._id ? null : p._id)
    if (!p.read) {
      setPlans(ps => ps!.map(x => x._id === p._id ? { ...x, read: true } : x))
      fetch('/api/yatra/share', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: p._id, read: true }) }).catch(() => {})
    }
  }
  async function remove(p: Plan) {
    if (!confirm(t('Remove this plan from your inbox?'))) return
    setPlans(ps => ps!.filter(x => x._id !== p._id))
    await fetch('/api/yatra/share?id=' + encodeURIComponent(p._id), { method: 'DELETE' }).catch(() => {})
  }

  if (error) return <p role="alert" style={{ color: '#8B1A1A' }}>{error}</p>
  if (!plans) return <p style={{ color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 8 }}><Loader2 size={16} className="animate-spin" /> {t('Loading…')}</p>
  if (!plans.length) return (
    <div className="card card-p" style={{ textAlign: 'center', padding: '40px 20px' }}>
      <Inbox size={34} color="#C9B9A6" style={{ display: 'inline-block' }} />
      <p style={{ fontSize: 16, fontWeight: 600, marginTop: 10 }}>{t('No plans yet')}</p>
      <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>{t('When someone shares a yatra plan with your email address, it appears here.')}</p>
      <Link href="/plan" className="btn btn-primary" style={{ marginTop: 14, display: 'inline-block' }}>{t('Plan a yatra')}</Link>
    </div>
  )
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {plans.map(p => (
        <div key={p._id} className="card" style={{ padding: 0, overflow: 'hidden', border: p.read ? undefined : '1.5px solid #F2C46B' }}>
          <button type="button" onClick={() => toggle(p)} aria-expanded={open === p._id}
            style={{ width: '100%', textAlign: 'left', background: p.read ? 'white' : '#FFFBF0', border: 'none', padding: '16px 18px', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>
                {!p.read && <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 8, background: '#C0570A', marginRight: 8, verticalAlign: 'middle' }} aria-label={t('New')} />}
                {p.from} → {p.to}
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 3 }}>
                {t('From {name}', { name: p.sender_name })} · {t('{n} days', { n: p.days })} · {t('{n} pilgrims', { n: p.pilgrims })} · {fmtDate(new Date(p.createdAt), lang, { day: 'numeric', month: 'short', year: 'numeric' })}
              </div>
              {p.message && <div style={{ fontSize: 14, marginTop: 6, fontStyle: 'italic', color: 'var(--muted)' }}>“{p.message}”</div>}
            </div>
            {open === p._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          {open === p._id && (
            <div style={{ padding: '4px 18px 18px', borderTop: '1px solid var(--ivory3, #EEE6DA)' }}>
              <ItineraryRenderer text={p.itinerary} />
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
                <Link href={`/plan?destination=${encodeURIComponent(p.to)}${p.deity ? `&deity=${encodeURIComponent(p.deity)}` : ''}`} className="btn btn-primary">{t('Plan my own version')}</Link>
                <button type="button" onClick={() => remove(p)} className="btn btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Trash2 size={15} /> {t('Remove')}</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
