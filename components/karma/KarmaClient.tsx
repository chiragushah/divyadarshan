'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Flame, CheckCircle2, Circle } from 'lucide-react'
import type { Level } from '@/lib/karma'
import { useT, useLang } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'
import { SHOW_STORE } from '@/lib/featureFlags'

interface Data {
  total: number; balance?: number; level: Level; next: Level | null; progress: number; toNext: number
  streak: number; doneToday: boolean
  perDay: { day: string; points: number }[]
  byAction: { action: string; label: string; points: number; count: number }[]
  recent: { label: string; points: number; at: string }[]
}

const WHERE: Record<string, string> = {
  shop_purchase: '/shop',
  panchang_daily: '/panchang', festival_read: '/festivals', recipe_cooked: '/festivals/prasad',
  temple_visit: '/explore', temple_verify: '/explore', temple_review: '/explore',
  journal_entry: '/yatra/journal', sankalp: '/manifest', whatsapp_join: '/panchang',
}

export default function KarmaClient({ ways, levels, dailyCap }: { ways: { key: string; how: string; points: number }[]; levels: Level[]; dailyCap: number }) {
  const t = useT()
  const lang = useLang()
  const [d, setD] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    fetch('/api/karma').then(async r => { const j = await r.json(); if (!r.ok) throw new Error(j.error); setD(j) }).catch(e => setErr(e.message || 'Could not load your karma right now'))
  }, [])

  const max = Math.max(10, ...(d?.perDay.map(p => p.points) ?? [0]))
  const day = (s: string) => new Date(s + 'T12:00:00Z').toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: lang === 'hi' ? 'short' : 'narrow', timeZone: 'UTC' })

  return (
    <>
      {err && <div className="card card-p" style={{ marginBottom: 18, color: 'var(--muted)' }}>{t('{err}. Please try again in a few minutes.', { err: t(err) })}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, marginBottom: 18 }}>
        <div className="card card-p" style={{ background: 'linear-gradient(160deg,#5C1010,#8B1A1A 60%,#B4520F)', color: '#FFF6E5', border: 'none' }}>
          <div style={{ fontSize: 13, opacity: .85 }}>{t('Karma earned')}</div>
          <div className="font-serif" style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.05 }}>{d ? d.total.toLocaleString('en-IN') : '—'}</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#F2C46B', marginTop: 4 }}>{d ? t(d.level.name) : ' '}</div>
          <div style={{ fontSize: 13, opacity: .9, marginTop: 2 }}>{d ? t(d.level.note) : ''}</div>
          {d && (
            <div style={{ marginTop: 16 }}>
              <div style={{ height: 8, borderRadius: 8, background: 'rgba(255,246,229,.25)', overflow: 'hidden' }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(d.progress * 100)}>
                <div style={{ height: '100%', width: `${d.progress * 100}%`, background: '#F2C46B' }} />
              </div>
              <div style={{ fontSize: 12.5, marginTop: 6, opacity: .9 }}>{d.next ? t('{n} points to {level}', { n: d.toNext, level: t(d.next.name) }) : t('You have reached the highest level.')}</div>
            </div>
          )}
        </div>

        {SHOW_STORE && (
        <div className="card card-p" style={{ border: '1.5px solid #F2C46B', background: '#FFFBF0' }}>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>{t('Points you can spend')}</div>
          <div className="font-serif" style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.1, color: '#8A5A00' }}>{d ? (d.balance ?? d.total).toLocaleString('en-IN') : '—'}</div>
          <div style={{ fontSize: 14, marginTop: 2 }}>{t('Worth {v} in the Pooja Store', { v: '₹' + Math.floor(((d?.balance ?? d?.total ?? 0) * 10) / 100).toLocaleString('en-IN') })}</div>
          <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 8, lineHeight: 1.55 }}>{t('100 points = ₹10. Use them for up to 20% of an order of puja items, and earn 1 point for every ₹10 you spend.')}</p>
          <Link href="/shop" className="btn btn-primary" style={{ marginTop: 10, display: 'inline-block' }}>{t('Shop puja items')}</Link>
        </div>
        )}

        <div className="card card-p">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Flame size={30} color={d?.streak ? '#C2410C' : '#C9B9A6'} />
            <div>
              <div className="font-serif" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1 }}>{d?.streak === 1 ? t('1 day') : t('{n} days', { n: d?.streak ?? 0 })}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>{t('Panchang streak')}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: 14 }}>
            {d?.doneToday ? <CheckCircle2 size={18} color="#166534" /> : <Circle size={18} color="#C9B9A6" />}
            {d?.doneToday ? t('You checked today’s panchang.') : <span>{t('Not yet today.')} <Link href="/panchang" style={{ color: 'var(--crimson)', fontWeight: 700 }}>{t('Open today’s panchang')}</Link></span>}
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 10, lineHeight: 1.5 }}>{t('Bonus 25 points every 7 days in a row, and 100 points at 30 days.')}</p>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 70, marginTop: 14 }} aria-label={t('Points earned in the last 14 days')}>
            {(d?.perDay ?? Array.from({ length: 14 }, (_, i) => ({ day: String(i), points: 0 }))).map(p => (
              <div key={p.day} title={t('{day}: {n} points', { day: p.day, n: p.points })} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                <div style={{ width: '100%', height: Math.max(3, (p.points / max) * 52), borderRadius: 3, background: p.points ? '#8B1A1A' : '#EDE4D8' }} />
                <span style={{ fontSize: 10, color: 'var(--muted2)' }}>{d ? day(p.day) : ''}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
        <div className="card card-p">
          <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 10 }}>{t('Ways to earn')}</h2>
          <p style={{ fontSize: 13.5, marginBottom: 10 }}><Link href="/challenges" style={{ color: 'var(--crimson)', fontWeight: 600 }}>{t('Festival challenges')}</Link> · <Link href="/invite" style={{ color: 'var(--crimson)', fontWeight: 600 }}>{t('Invite friends')}</Link></p>
          {ways.filter(w => !w.key.startsWith('streak') && w.how && (SHOW_STORE || w.key !== 'shop_purchase')).map(w => (
            <div key={w.key} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '9px 0', borderTop: '1px solid #00000010', fontSize: 14 }}>
              <Link href={WHERE[w.key] ?? '/'} style={{ color: 'var(--ink)', textDecoration: 'none' }}>{t(w.how)}</Link>
              <strong style={{ color: '#8B1A1A', whiteSpace: 'nowrap' }}>{w.key === 'shop_purchase' ? t('+1 per ₹10') : w.points ? '+' + w.points : t('Bonus')}</strong>
            </div>
          ))}
          <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 10 }}>{t('Each thing counts once (a temple once, a festival guide once, the panchang once a day). Up to {n} points a day.', { n: dailyCap })}</p>
        </div>

        <div className="card card-p">
          <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 10 }}>{t('Recent activity')}</h2>
          {d && d.recent.length === 0 && <p style={{ fontSize: 14, color: 'var(--muted)' }}>{t('Nothing yet. A good first step:')} <Link href="/panchang" style={{ color: 'var(--crimson)', fontWeight: 700 }}>{t('check today’s panchang')}</Link>{lang === 'hi' ? '।' : '.'}</p>}
          {d?.recent.map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 0', borderTop: '1px solid #00000010', fontSize: 14 }}>
              <span>{t(r.label)} <span style={{ color: 'var(--muted2)', fontSize: 12 }}>· {fmtDate(new Date(r.at), lang, { day: 'numeric', month: 'short' })}</span></span>
              <strong style={{ color: r.points < 0 ? '#9B1C1C' : '#166534' }}>{r.points < 0 ? '−' + Math.abs(r.points) : '+' + r.points}</strong>
            </div>
          ))}
        </div>

        <div className="card card-p">
          <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 10 }}>{t('Levels')}</h2>
          {levels.map(l => (
            <div key={l.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 0', borderTop: '1px solid #00000010', fontSize: 14, fontWeight: d?.level.name === l.name ? 700 : 400 }}>
              <span>{t(l.name)} <span style={{ color: 'var(--muted2)', fontWeight: 400, fontSize: 12.5 }}>· {t(l.note)}</span></span>
              <span style={{ whiteSpace: 'nowrap' }}>{l.min.toLocaleString('en-IN')}+</span>
            </div>
          ))}
          <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 10, lineHeight: 1.5 }}>{t('Karma points are a way to keep track of your own habits. They are not a measure of anyone’s devotion.')}</p>
        </div>
      </div>
    </>
  )
}
