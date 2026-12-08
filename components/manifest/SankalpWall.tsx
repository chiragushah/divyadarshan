'use client'
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { Flag, HandHeart, Landmark, Loader2, Sparkles } from 'lucide-react'
import { useLang, useT } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'

type S = { _id: string; intention: string; deity: string; temple_name?: string; temple_slug?: string; status: 'active' | 'fulfilled'; fulfilled_note?: string; createdAt: string; prayers: number; user_name: string }
const DEITIES = ['Ganesha', 'Lakshmi', 'Durga', 'Shiva', 'Krishna', 'Saraswati', 'Hanuman', 'Parvati', 'Kali', 'Surya', 'Navagraha Shanti', 'Other']
const KEY = 'dd_wall_done'
const readDone = (): Record<string, string> => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} } }
const saveDone = (d: Record<string, string>) => { try { localStorage.setItem(KEY, JSON.stringify(d)) } catch {} }

export default function SankalpWall() {
  const t = useT()
  const lang = useLang()
  const [items, setItems] = useState<S[] | null>(null)
  const [deity, setDeity] = useState('')
  const [fulfilled, setFulfilled] = useState(false)
  const [more, setMore] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState<Record<string, string>>({})
  useEffect(() => setDone(readDone()), [])

  const load = useCallback(async (before?: string) => {
    setLoading(true)
    const q = new URLSearchParams({ ...(deity ? { deity } : {}), ...(fulfilled ? { fulfilled: '1' } : {}), ...(before ? { before } : {}) })
    const j = await fetch('/api/sankalp?' + q).then(r => r.json()).catch(() => ({ sankalpas: [] }))
    const list: S[] = j.sankalpas || []
    setItems(prev => before ? [...(prev || []), ...list] : list)
    setMore(list.length === 30)
    setLoading(false)
  }, [deity, fulfilled])
  useEffect(() => { setItems(null); load() }, [load])

  async function act(s: S, action: 'pray' | 'report') {
    if (done[s._id + action]) return
    if (action === 'report' && !confirm(t('Report this Sankalp as unsuitable? It is hidden after a few reports.'))) return
    const next = { ...done, [s._id + action]: '1' }; setDone(next); saveDone(next)
    if (action === 'pray') setItems(xs => xs!.map(x => x._id === s._id ? { ...x, prayers: x.prayers + 1 } : x))
    else setItems(xs => xs!.filter(x => x._id !== s._id))
    fetch('/api/sankalp', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: s._id, action }) }).catch(() => {})
  }

  const chip = (on: boolean): React.CSSProperties => ({ padding: '6px 12px', borderRadius: 999, border: `1.5px solid ${on ? 'var(--crimson)' : 'var(--ivory3, #E8DFD3)'}`, background: on ? 'var(--crimson)' : '#fff', color: on ? '#fff' : 'var(--ink)', fontSize: 13, fontWeight: 600, cursor: 'pointer' })
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18, alignItems: 'center' }}>
        <button type="button" style={chip(!deity)} onClick={() => setDeity('')} aria-pressed={!deity}>{t('All deities')}</button>
        {DEITIES.map(d => <button key={d} type="button" style={chip(deity === d)} onClick={() => setDeity(deity === d ? '' : d)} aria-pressed={deity === d}>{t(d)}</button>)}
        <label style={{ marginLeft: 'auto', display: 'inline-flex', gap: 6, alignItems: 'center', fontSize: 13.5, fontWeight: 600 }}>
          <input type="checkbox" checked={fulfilled} onChange={e => setFulfilled(e.target.checked)} /> {t('Only fulfilled')}
        </label>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
        <Link href="/manifest/write" className="btn btn-primary">{t('Write your Sankalp')}</Link>
        <Link href="/manifest/my-sankalpas" className="btn btn-ghost">{t('My Sankalpas')}</Link>
      </div>

      {!items ? <p style={{ color: 'var(--muted)', display: 'flex', gap: 8, alignItems: 'center' }}><Loader2 size={16} className="animate-spin" /> {t('Loading…')}</p>
        : !items.length ? (
          <div className="card card-p" style={{ textAlign: 'center', padding: '36px 18px' }}>
            <Sparkles size={30} color="#C9B9A6" style={{ display: 'inline-block' }} />
            <p style={{ fontWeight: 600, marginTop: 10 }}>{t('No shared Sankalpas here yet')}</p>
            <p style={{ fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>{t('When you write a Sankalp, choose “Anonymous” or “Public” to share it here.')}</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
            {items.map(s => (
              <article key={s._id} className="card card-p" style={{ display: 'flex', flexDirection: 'column', gap: 10, borderTop: `3px solid ${s.status === 'fulfilled' ? '#2F7D4F' : '#C0570A'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12.5, color: 'var(--muted2)' }}>
                  <span style={{ fontWeight: 700, color: 'var(--crimson)' }}>{t(s.deity)}</span>
                  <span>{fmtDate(new Date(s.createdAt), lang, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{s.intention}</p>
                {s.temple_name && (
                  <p style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', gap: 6, alignItems: 'center' }}><Landmark size={14} />
                    {s.temple_slug ? <Link href={`/temple/${s.temple_slug}`} style={{ color: 'var(--crimson)' }}>{s.temple_name}</Link> : s.temple_name}</p>
                )}
                {s.status === 'fulfilled' && (
                  <p style={{ fontSize: 13.5, background: '#EEF7F0', color: '#22583A', padding: '8px 10px', borderRadius: 8 }}>
                    <strong>{t('Fulfilled')}</strong>{s.fulfilled_note ? ` — ${s.fulfilled_note}` : ''}</p>
                )}
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>— {s.user_name}</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" onClick={() => act(s, 'pray')} disabled={!!done[s._id + 'pray']} aria-label={t('I prayed for this')}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 10px', borderRadius: 999, border: '1.5px solid #F2C46B', background: done[s._id + 'pray'] ? '#FFF3D6' : '#fff', fontSize: 13, fontWeight: 600, color: '#8A5A00', cursor: done[s._id + 'pray'] ? 'default' : 'pointer' }}>
                      <HandHeart size={15} /> {s.prayers > 0 ? s.prayers : ''} {done[s._id + 'pray'] ? t('Prayed') : t('Pray')}
                    </button>
                    <button type="button" onClick={() => act(s, 'report')} title={t('Report')} aria-label={t('Report')}
                      style={{ padding: '6px 8px', borderRadius: 999, border: '1.5px solid var(--ivory3, #E8DFD3)', background: '#fff', color: 'var(--muted2)', cursor: 'pointer' }}><Flag size={14} /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      {more && items && (
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button type="button" className="btn btn-ghost" disabled={loading} onClick={() => load(items[items.length - 1]?.createdAt)}>{loading ? t('Loading…') : t('Show more')}</button>
        </div>
      )}
    </div>
  )
}
