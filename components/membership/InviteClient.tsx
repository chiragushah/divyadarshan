'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Gift, Loader2, Share2, Users } from 'lucide-react'
import { useT, useLang } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'
import { C } from '@/components/shop/ui'
import { KARMA_ACTIONS } from '@/lib/karma'

type Data = { code: string; link: string; joined: number; members: number; points: number; rewardedThisMonth: number; monthlyLimit: number; recent: { when: string; who: string; member: boolean }[] }

export default function InviteClient() {
  const t = useT()
  const lang = useLang()
  const [d, setD] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [copied, setCopied] = useState(false)
  useEffect(() => { fetch('/api/referral').then(r => r.ok ? r.json() : Promise.reject()).then(setD).catch(() => setErr(t('Could not load your invite link. Please try again.'))) }, [])
  const msg = d ? t('I use DivyaDarshanam to plan temple visits, check the panchang and follow festivals. Join free with my link: {link}', { link: d.link }) : ''
  async function copy() { if (!d) return; try { await navigator.clipboard.writeText(d.link); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {} }
  async function share() {
    try { if (navigator.share) { await navigator.share({ title: 'DivyaDarshanam', text: msg }); return } } catch { return }
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }
  const stat = (n: number | string, label: string) => (
    <div className="card card-p" style={{ textAlign: 'center' }}><div className="font-serif" style={{ fontSize: 34, fontWeight: 700, color: C.crimson }}>{n}</div><div style={{ fontSize: 13, color: C.muted }}>{label}</div></div>
  )
  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 16px 72px' }}>
      <h1 className="font-serif" style={{ fontSize: 'clamp(30px, 5vw, 40px)', fontWeight: 600 }}>{t('Invite friends')}</h1>
      <p style={{ fontSize: 16, color: C.muted, lineHeight: 1.6, maxWidth: 640, margin: '6px 0 20px' }}>
        {t('Share DivyaDarshanam with family and friends. You get {a} karma points when a friend joins with your link (up to {m} friends a month), and they get {b} points as a welcome. If a friend becomes a member, you get a free month of membership, or {c} points if you are not a member yet.', { a: KARMA_ACTIONS.referral_join.points, b: KARMA_ACTIONS.referral_welcome.points, c: KARMA_ACTIONS.referral_member.points, m: d?.monthlyLimit ?? 10 })}
      </p>
      {err && <p role="alert" style={{ color: '#C62828' }}>{err}</p>}
      {!d && !err && <p style={{ color: C.muted, display: 'flex', gap: 8, alignItems: 'center' }}><Loader2 size={16} className="animate-spin" /> {t('Loading…')}</p>}
      {d && (
        <>
          <div className="card card-p" style={{ border: '1.5px solid #F2C46B', background: '#FFFBF0' }}>
            <div style={{ fontSize: 13, color: C.muted }}>{t('Your invite link')}</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginTop: 6 }}>
              <code style={{ fontSize: 15, background: 'white', border: `1px solid ${C.border}`, borderRadius: 8, padding: '8px 12px', flex: 1, minWidth: 240, overflowWrap: 'anywhere' }}>{d.link}</code>
              <button type="button" onClick={copy} className="btn btn-ghost" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }} aria-live="polite">{copied ? <><Check size={15} /> {t('Link copied')}</> : <><Copy size={15} /> {t('Copy link')}</>}</button>
              <button type="button" onClick={share} className="btn btn-primary" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><Share2 size={15} /> {t('Share on WhatsApp')}</button>
            </div>
            <p style={{ fontSize: 13, color: C.muted, marginTop: 8 }}>{t('Your code: {code}. Friends can also type the link with ?ref={code} at the end.', { code: d.code })}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginTop: 16 }}>
            {stat(d.joined, t('Friends joined'))}
            {stat(d.members, t('Became members'))}
            {stat(d.points, t('Points earned'))}
            {stat(`${d.rewardedThisMonth}/${d.monthlyLimit}`, t('Rewarded this month'))}
          </div>
          <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, margin: '24px 0 10px', display: 'flex', gap: 8, alignItems: 'center' }}><Users size={20} /> {t('Friends who joined')}</h2>
          {d.recent.length ? (
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
              {d.recent.map((r, i) => (
                <li key={i} className="card" style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 14 }}>
                  <span>{r.who}</span>
                  <span style={{ color: C.muted }}>{r.member && <><Gift size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> {t('Member')} · </>}{fmtDate(new Date(r.when), lang, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </li>
              ))}
            </ul>
          ) : <p style={{ fontSize: 14, color: C.muted }}>{t('No one yet. Share your link on your family WhatsApp group to start.')}</p>}
          <p style={{ fontSize: 13, color: C.muted2, marginTop: 18 }}>{t('Only new accounts count, each person once. Points have no cash value.')} <Link href="/karma" style={{ color: C.crimson }}>{t('See your karma points')}</Link></p>
        </>
      )}
    </div>
  )
}
