'use client'
import { useState } from 'react'
import { HandHeart, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useT } from '@/lib/i18n/client'

export default function CustomPackagePage() {
  const t = useT()
  const [form, setForm] = useState({ name:'', email:'', phone:'', city:'', pilgrims:'2', travel_date:'', budget:'', temples:'', message:'' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, type: 'custom', package_title: 'Custom Yatra Request' }),
    })
    setSubmitted(true)
    setSubmitting(false)
  }

  if (submitted) return (
    <div className="max-w-lg mx-auto px-6 py-20 text-center">
      <div className="mb-4"><HandHeart size={40} style={{ display: 'inline-block', color: 'var(--crimson)' }} /></div>
      <h2 className="font-serif text-3xl font-medium mb-3">{t('Request Received!')}</h2>
      <p className="mb-6" style={{ color:'var(--muted)' }}>{t('Our yatra expert will call you within 24 hours on your WhatsApp number.')}</p>
      <Link href="/packages" className="btn btn-primary">{t('View All Packages')}</Link>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-8">
        <div className="section-label">{t('Personalised Pilgrimage')}</div>
        <h1 className="font-serif text-4xl font-medium mb-3">{t('Custom Yatra Request')}</h1>
        <p style={{ color:'var(--muted)' }}>{t('Tell us what you have in mind — temples, dates, group size and budget. We design the perfect itinerary.')}</p>
      </div>
      <form onSubmit={submit} className="card card-p space-y-4">
        {[
          { key:'name',  label:'Full Name',      type:'text',  req:true  },
          { key:'email', label:'Email',           type:'email', req:true  },
          { key:'phone', label:'WhatsApp Number', type:'tel',   req:true  },
          { key:'city',  label:'Your City',       type:'text',  req:false },
        ].map(f => (
          <div key={f.key}>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color:'var(--muted2)' }}>{t(f.label)}{f.req && ' *'}</label>
            <input type={f.type} required={f.req} placeholder={t(f.label)}
              value={(form as any)[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
              className="input w-full" />
          </div>
        ))}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color:'var(--muted2)' }}>{t('Pilgrims')}</label>
            <select value={form.pilgrims} onChange={e => setForm(p => ({ ...p, pilgrims: e.target.value }))} className="input w-full">
              {[1,2,3,4,5,6,8,10,15,20,25,30].map(n => <option key={n} value={n}>{n===1 ? t('{n} pilgrim', { n }) : t('{n} pilgrims', { n })}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color:'var(--muted2)' }}>{t('Budget/Person')}</label>
            <select value={form.budget} onChange={e => setForm(p => ({ ...p, budget: e.target.value }))} className="input w-full">
              <option value="">{t('Select budget')}</option>
              <option value="Under ₹10,000">{t('Under ₹10,000')}</option>
              <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000</option>
              <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
              <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
              <option value="Above ₹1,00,000">{t('Above ₹1,00,000')}</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color:'var(--muted2)' }}>{t('Temples / Circuit You Want *')}</label>
          <textarea rows={3} required placeholder={t('e.g. 4 Jyotirlingas in Maharashtra, or Vaishno Devi + Amarnath, or full South India circuit')}
            value={form.temples} onChange={e => setForm(p => ({ ...p, temples: e.target.value }))}
            className="input w-full resize-none" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color:'var(--muted2)' }}>{t('Additional Requirements')}</label>
          <textarea rows={3} placeholder={t('Accessibility needs, dietary preferences, accommodation type, travel style...')}
            value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
            className="input w-full resize-none" />
        </div>
        <button type="submit" disabled={submitting} className="btn btn-primary w-full justify-center">
          {submitting ? <><Loader2 size={14} className="animate-spin" /> {t('Sending...')}</> : <><HandHeart size={14} /> {t('Request Custom Yatra')}</>}
        </button>
        <p className="text-center text-xs" style={{ color:'var(--muted2)' }}>{t('We respond within 24 hours via WhatsApp & Email')}</p>
      </form>
    </div>
  )
}
