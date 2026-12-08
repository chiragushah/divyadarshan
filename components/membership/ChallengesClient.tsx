'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarDays, Check, Crown, Loader2, Trophy } from 'lucide-react'
import toast from 'react-hot-toast'
import { useT, useLang } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'
import { C } from '@/components/shop/ui'

type Step = { label: string; count: number; done: number }
type Ch = { slug: string; title: string; festival?: string; start: string; end: string; blurb: string; reward: number; state: 'upcoming' | 'live' | 'ended'; joined: boolean; complete?: boolean; rewarded?: number; steps: Step[] }

export default function ChallengesClient() {
  const t = useT()
  const lang = useLang()
  const [list, setList] = useState<Ch[] | null>(null)
  const [member, setMember] = useState(false)
  const [busy, setBusy] = useState('')
  const load = () => fetch('/api/challenges').then(r => r.json()).then(j => { setList(j.challenges || []); setMember(!!j.member) }).catch(() => setList([]))
  useEffect(() => { load() }, [])
  async function join(c: Ch) {
    setBusy(c.slug)
    const r = await fetch('/api/challenges', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: c.slug }) })
    setBusy('')
    if (r.status === 401) { window.location.href = '/auth/signin?callbackUrl=/challenges'; return }
    if (!r.ok) { toast.error((await r.json().catch(() => ({}))).error || t('Something went wrong. Please try again.')); return }
    toast.success(t('Joined: {title}', { title: t(c.title) })); load()
  }
  const day = (s: string) => fmtDate(new Date(s + 'T00:00:00'), lang, { day: 'numeric', month: 'short' })
  const shown = (list || []).filter(c => c.state !== 'ended' || c.joined)
  return (
    <div style={{ maxWidth: 980, margin: '0 auto', padding: '32px 16px 72px' }}>
      <h1 className="font-serif" style={{ fontSize: 'clamp(30px, 5vw, 40px)', fontWeight: 600 }}>{t('Festival challenges')}</h1>
      <p style={{ fontSize: 16, color: C.muted, lineHeight: 1.6, maxWidth: 660, margin: '6px 0 6px' }}>{t('Short goals around the festivals, built on what you already do here: checking the panchang, cooking prasad, visiting temples. Join one, and the bonus points arrive when you finish.')}</p>
      <p style={{ fontSize: 14, color: '#8A5A00', marginBottom: 20, display: 'flex', gap: 6, alignItems: 'center' }}><Crown size={15} /> {member ? t('You are a member: your challenge rewards are doubled.') : <>{t('Members get double rewards.')} <Link href="/membership" style={{ color: C.crimson, fontWeight: 600 }}>{t('See membership')}</Link></>}</p>
      {!list ? <p style={{ color: C.muted, display: 'flex', gap: 8, alignItems: 'center' }}><Loader2 size={16} className="animate-spin" /> {t('Loading…')}</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14 }}>
          {shown.map(c => {
            const pct = Math.round(100 * c.steps.reduce((a, s) => a + Math.min(1, s.done / s.count), 0) / c.steps.length)
            return (
              <article key={c.slug} className="card card-p" style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: `3px solid ${c.complete ? '#2F7D4F' : c.state === 'live' ? C.saffron : C.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: c.state === 'live' ? C.saffron : C.muted2 }}>{c.state === 'live' ? t('On now') : c.state === 'upcoming' ? t('Coming up') : t('Ended')}</span>
                  <span style={{ fontSize: 12.5, color: C.muted, display: 'inline-flex', gap: 4, alignItems: 'center' }}><CalendarDays size={13} /> {day(c.start)} – {day(c.end)}</span>
                </div>
                <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.25 }}>{t(c.title)}</h2>
                <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.55 }}>{t(c.blurb)}</p>
                <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6, fontSize: 14 }}>
                  {c.steps.map((s, i) => (
                    <li key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>{s.done >= s.count ? <Check size={15} color="#166534" /> : <span style={{ width: 15 }} />}{t(s.label)}</span>
                      {c.joined && <span style={{ color: C.muted, whiteSpace: 'nowrap' }}>{s.done}/{s.count}</span>}
                    </li>
                  ))}
                </ul>
                {c.joined && <div aria-label={t('{n}% done', { n: pct })} style={{ height: 8, background: '#F0EAE0', borderRadius: 8, overflow: 'hidden' }}><div style={{ width: `${pct}%`, height: '100%', background: c.complete ? '#2F7D4F' : C.saffron }} /></div>}
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#8A5A00', display: 'inline-flex', gap: 5, alignItems: 'center' }}><Trophy size={15} /> +{c.complete && c.rewarded ? c.rewarded : c.reward * (member ? 2 : 1)} {t('points')}</span>
                  {c.complete ? <span style={{ fontWeight: 700, color: '#166534' }}>{t('Completed')}</span>
                    : c.joined ? <span style={{ fontSize: 13, color: C.muted }}>{t('Joined')}</span>
                    : c.state !== 'ended' && <button type="button" className="btn btn-primary" disabled={busy === c.slug} onClick={() => join(c)}>{busy === c.slug ? t('Joining…') : t('Join')}</button>}
                </div>
                {c.festival && <Link href={`/festivals/${c.festival}`} style={{ fontSize: 13, color: C.crimson }}>{t('Read the festival guide')}</Link>}
              </article>
            )
          })}
        </div>
      )}
      <p style={{ fontSize: 13, color: C.muted2, marginTop: 18 }}>{t('Progress counts what you do on the site between the start and end dates (India time). Points have no cash value.')}</p>
    </div>
  )
}
