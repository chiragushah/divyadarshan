'use client'
import { useEffect, useMemo, useState } from 'react'
import UpgradeNote from '@/components/membership/UpgradeNote'
import { Sparkles, Pencil } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

type Seg = { index: number; name: string; endLabel: string; last: boolean }
type Props = { naks: Seg[]; rashis: Seg[]; nakNames: string[]; rashiNames: string[]; dayLabel: string }

const TARAS = [
  ['Janma', null, 'Your own star. Fine for routine and prayer; keep big new starts for another day.'],
  ['Sampat', true, 'Wealth and gain. Good for money matters, buying and new work.'],
  ['Vipat', false, 'Obstacles. Avoid starting important things; finish what is already moving.'],
  ['Kshema', true, 'Well-being. Good for health, home and family matters.'],
  ['Pratyari', false, 'Opposition. Avoid confrontations, contracts and long journeys.'],
  ['Sadhana', true, 'Achievement. Good for effort that needs to succeed: exams, meetings, launches.'],
  ['Naidhana', false, 'The weakest star of the cycle. Keep the day quiet; do japa and charity.'],
  ['Mitra', true, 'Friendly. Good for meeting people, partnerships and travel.'],
  ['Parama Mitra', true, 'Very friendly. One of the best days of the cycle for any good work.'],
] as const
const tara = (b: number, d: number) => TARAS[(((d - b + 27) % 27)) % 9]
const house = (b: number, d: number) => ((d - b + 12) % 12) + 1
const rashisForNak = (n: number) => { const a = Math.floor(n * 360 / 27 / 30), b = Math.floor(((n + 1) * 360 / 27 - 1e-9) / 30); return a === b ? [a] : [a, b] }
const tone = (g: boolean | null) => g === true ? { bg: '#E8F5EC', fg: '#166534', t: 'Good' } : g === false ? { bg: '#FDECEC', fg: '#9B1C1C', t: 'Take care' } : { bg: '#FFF6E0', fg: '#8A5A00', t: 'Mixed' }
const ZONES = [['India (IST)', 330], ['Nepal', 345], ['Sri Lanka', 330], ['UAE / Oman', 240], ['Saudi / Qatar / Kuwait', 180], ['UK (GMT)', 0], ['UK summer (BST)', 60], ['Singapore / Malaysia', 480], ['US Eastern (EST)', -300], ['US Pacific (PST)', -480], ['Australia Sydney (AEST)', 600]] as const

export default function PersonalPanchang({ naks, rashis, nakNames, rashiNames, dayLabel }: Props) {
  const tr = useT()
  const [j, setJ] = useState<{ nak: number; rashi: number } | null | undefined>(undefined)
  const [edit, setEdit] = useState(false)
  const [mode, setMode] = useState<'birth' | 'star'>('birth')
  const [f, setF] = useState({ date: '', time: '', off: 330, nak: 0, rashi: 0 })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [locked, setLocked] = useState(false)
  useEffect(() => { fetch('/api/me/janma').then(r => r.json()).then(x => { setJ(x.janma); setLocked(!!x.locked) }).catch(() => setJ(null)) }, [])
  const rOpts = useMemo(() => rashisForNak(f.nak), [f.nak])

  async function save(e: React.FormEvent) {
    e.preventDefault(); setErr('')
    if (mode === 'birth' && (!f.date || !f.time)) { setErr(tr('Enter both your birth date and time.')); return }
    setBusy(true)
    const body = mode === 'birth' ? { date: f.date, time: f.time, utcOffsetMin: f.off } : { nak: f.nak, rashi: rOpts.includes(f.rashi) ? f.rashi : rOpts[0] }
    const r = await fetch('/api/me/janma', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const x = await r.json().catch(() => ({})); setBusy(false)
    if (!r.ok) { setErr(x.error ? tr(x.error) : tr('Could not save. Please try again.')); return }
    setJ(x.janma); setEdit(false)
  }
  async function clear() { await fetch('/api/me/janma', { method: 'DELETE' }); setJ(null); setEdit(true) }

  if (j === undefined) return null
  const input: React.CSSProperties = { padding: '8px 10px', border: '1px solid #00000025', borderRadius: 8, fontSize: 14, background: 'white' }
  const tab = (on: boolean): React.CSSProperties => ({ padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: `1px solid ${on ? 'var(--crimson)' : '#00000020'}`, background: on ? 'var(--crimson)' : 'white', color: on ? 'white' : 'var(--muted)' })

  if (locked) return (
    <section className="card card-p" style={{ marginBottom: 20, borderLeft: '4px solid var(--saffron, #C0570A)' }}>
      <h2 className="font-serif" style={{ fontSize: 20, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}><Sparkles size={18} color="#C0570A" /> {tr('Your personal panchang')}</h2>
      <p style={{ fontSize: 14, color: 'var(--muted)', margin: '6px 0 12px', lineHeight: 1.6 }}>{tr('See, every day, whether the day’s star and Moon are favourable for you (Tarabalam and Chandrabalam), with a warning on Chandrashtama days.')}</p>
      <UpgradeNote message={tr('The personal panchang is a member benefit.')} />
    </section>
  )
  if (!j || edit) return (
    <section className="card card-p" style={{ marginBottom: 20, borderLeft: '4px solid var(--saffron, #C0570A)' }}>
      <h2 className="font-serif" style={{ fontSize: 20, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}><Sparkles size={18} color="#C0570A" /> {tr('Your personal panchang')}</h2>
      <p style={{ fontSize: 14, color: 'var(--muted)', margin: '6px 0 14px', lineHeight: 1.6 }}>
        {tr('Add your birth star (janma nakshatra) and Moon sign to see, every day, whether the day’s star and Moon are favourable for you (Tarabalam and Chandrabalam), and get a warning on Chandrashtama days.')}
      </p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        <button type="button" style={tab(mode === 'birth')} onClick={() => setMode('birth')}>{tr('I know my birth date and time')}</button>
        <button type="button" style={tab(mode === 'star')} onClick={() => setMode('star')}>{tr('I know my nakshatra')}</button>
      </div>
      <form onSubmit={save} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}>
        {mode === 'birth' ? (<>
          <label style={{ fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4 }}>{tr('Birth date')}<input style={input} type="date" required min="1900-01-01" max="2100-12-31" value={f.date} onChange={e => setF({ ...f, date: e.target.value })} /></label>
          <label style={{ fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4 }}>{tr('Birth time')}<input style={input} type="time" required value={f.time} onChange={e => setF({ ...f, time: e.target.value })} /></label>
          <label style={{ fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4 }}>{tr('Born in')}<select style={input} value={f.off} onChange={e => setF({ ...f, off: +e.target.value })}>{ZONES.map(([n, o]) => <option key={n} value={o}>{tr(n)}</option>)}</select></label>
        </>) : (<>
          <label style={{ fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4 }}>{tr('Nakshatra')}<select style={input} value={f.nak} onChange={e => { const n = +e.target.value; setF({ ...f, nak: n, rashi: rashisForNak(n)[0] }) }}>{nakNames.map((n, i) => <option key={n} value={i}>{tr(n)}</option>)}</select></label>
          <label style={{ fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4 }}>{tr('Rashi (Moon sign)')}<select style={input} value={rOpts.includes(f.rashi) ? f.rashi : rOpts[0]} onChange={e => setF({ ...f, rashi: +e.target.value })}>{rOpts.map(r => <option key={r} value={r}>{tr(rashiNames[r])}</option>)}</select></label>
        </>)}
        <button className="btn btn-primary" disabled={busy} style={{ padding: '8px 18px' }}>{tr(busy ? 'Saving…' : 'Show my day')}</button>
        {j && <button type="button" className="btn btn-ghost" onClick={() => setEdit(false)}>{tr('Cancel')}</button>}
      </form>
      {err && <p role="alert" style={{ color: '#9B1C1C', fontSize: 13.5, marginTop: 10 }}>{err}</p>}
      <p style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 12 }}>{tr('We keep only your nakshatra and rashi, not your birth date or time.')}</p>
    </section>
  )

  return (
    <section className="card card-p" style={{ marginBottom: 20, borderLeft: '4px solid var(--saffron, #C0570A)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
        <h2 className="font-serif" style={{ fontSize: 20, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}><Sparkles size={18} color="#C0570A" /> {tr('Your day, {date}', { date: dayLabel })}</h2>
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>{tr('for {nak} nakshatra, {rashi} rashi', { nak: tr(nakNames[j.nak]), rashi: tr(rashiNames[j.rashi]) })}</span>
        <button onClick={() => setEdit(true)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--crimson)', fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}><Pencil size={13} /> {tr('Change')}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginTop: 12 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted2)', marginBottom: 6 }}>{tr('Tarabalam (star strength)')}</div>
          {naks.map(s => { const t = tara(j.nak, s.index), c = tone(t[1]); return (
            <div key={s.index + s.endLabel} style={{ padding: '6px 0', borderBottom: '1px solid #00000010' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: 14.5 }}>{tr(t[0])}</strong>
                <span style={{ fontSize: 11.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: c.bg, color: c.fg }}>{tr(c.t)}</span>
                <span style={{ fontSize: 12.5, color: 'var(--muted2)' }}>{naks.length > 1 ? (s.last ? tr('{x} (rest of the day)', { x: tr(s.name) }) : tr('{x} until {e}', { x: tr(s.name), e: s.endLabel })) : tr(s.name)}</span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '3px 0 0', lineHeight: 1.55 }}>{tr(t[2])}</p>
            </div>) })}
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted2)', marginBottom: 6 }}>{tr('Chandrabalam (Moon strength)')}</div>
          {rashis.map(s => { const h = house(j.rashi, s.index), good = [1, 3, 6, 7, 10, 11].includes(h), c = h === 8 ? { bg: '#FDECEC', fg: '#9B1C1C', t: 'Chandrashtama' } : tone(good ? true : false); return (
            <div key={s.index + s.endLabel} style={{ padding: '6px 0', borderBottom: '1px solid #00000010' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: 14.5 }}>{tr('Moon {h}{sfx} from your sign', { h, sfx: ['st', 'nd', 'rd'][h - 1] || 'th' })}</strong>
                <span style={{ fontSize: 11.5, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: c.bg, color: c.fg }}>{tr(c.t)}</span>
                <span style={{ fontSize: 12.5, color: 'var(--muted2)' }}>{rashis.length > 1 ? (s.last ? tr('Moon in {x} (rest of the day)', { x: tr(s.name) }) : tr('Moon in {x} until {e}', { x: tr(s.name), e: s.endLabel })) : tr('Moon in {x}', { x: tr(s.name) })}</span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '3px 0 0', lineHeight: 1.55 }}>
                {tr(h === 8 ? 'Chandrashtama: avoid new beginnings, travel and arguments; a good time for prayer and rest.' : good ? 'The Moon supports you. A good time for your plans.' : 'The Moon is weak for you. Routine work is fine; take big decisions with care.')}
              </p>
            </div>) })}
        </div>
      </div>
      <p style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 12 }}>{tr('A general guide from your birth star and Moon sign. For a major muhurat (marriage, griha pravesh), please also consult your family pandit.')} <button onClick={clear} style={{ background: 'none', border: 'none', color: 'var(--muted2)', textDecoration: 'underline', cursor: 'pointer', fontSize: 12, padding: 0 }}>{tr('Remove my details')}</button></p>
    </section>
  )
}
