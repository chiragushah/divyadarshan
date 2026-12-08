'use client'
import { useEffect, useMemo, useState } from 'react'
import UpgradeNote from '@/components/membership/UpgradeNote'
import { Sparkles, Pencil } from 'lucide-react'
import { useT } from '@/lib/i18n/client'
import { CITIES } from '@/lib/cityCoords'
import { BIRTH_COUNTRIES, offsetAt, fmtOffset } from '@/lib/panchang/birthPlaces'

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

export default function PersonalPanchang({ naks, rashis, nakNames, rashiNames, dayLabel }: Props) {
  const tr = useT()
  const [j, setJ] = useState<{ nak: number; rashi: number } | null | undefined>(undefined)
  const [edit, setEdit] = useState(false)
  const [mode, setMode] = useState<'birth' | 'star'>('birth')
  const [f, setF] = useState({ date: '', time: '', country: 'India', tz: 'Asia/Kolkata', city: '', nak: 0, rashi: 0 })
  const [err, setErr] = useState('')
  const [fe, setFe] = useState<Record<string, string>>({})
  const country = BIRTH_COUNTRIES.find(c => c.name === f.country) ?? BIRTH_COUNTRIES[0]
  const off = f.date && f.time && f.tz ? offsetAt(f.tz, f.date, f.time) : null
  useEffect(() => {
    setFe(prev => {
      const n = { ...prev }
      if (f.date) delete n.date
      if (f.time) delete n.time
      if (f.city.trim().length >= 2) delete n.city
      if (f.tz) delete n.tz
      if (Object.keys(n).length === 0 && Object.keys(prev).length) setErr('')
      return Object.keys(n).length === Object.keys(prev).length ? prev : n
    })
  }, [f.date, f.time, f.city, f.tz])
  const [busy, setBusy] = useState(false)
  const [locked, setLocked] = useState(false)
  useEffect(() => { fetch('/api/me/janma').then(r => r.json()).then(x => { setJ(x.janma); setLocked(!!x.locked) }).catch(() => setJ(null)) }, [])
  const rOpts = useMemo(() => rashisForNak(f.nak), [f.nak])

  async function save(e: React.FormEvent) {
    e.preventDefault(); setErr('')
    if (mode === 'birth') {
      const er: Record<string, string> = {}
      if (!f.date) er.date = tr('Enter your birth date.')
      if (!f.time) er.time = tr('Enter your birth time. If you know it only roughly, give your best guess.')
      if (f.city.trim().length < 2) er.city = tr('Enter the city, town or village where you were born.')
      if (country.zones.length > 1 && !f.tz) er.tz = tr('Choose the time zone of your birth place.')
      setFe(er)
      if (Object.keys(er).length) { setErr(tr('Please check the highlighted fields.')); return }
    }
    setBusy(true)
    const body = mode === 'birth' ? { date: f.date, time: f.time, utcOffsetMin: off ?? 330 } : { nak: f.nak, rashi: rOpts.includes(f.rashi) ? f.rashi : rOpts[0] }
    const r = await fetch('/api/me/janma', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const x = await r.json().catch(() => ({})); setBusy(false)
    if (!r.ok) { setErr(x.error ? tr(x.error) : tr('Could not save. Please try again.')); return }
    setJ(x.janma); setEdit(false)
  }
  async function clear() { await fetch('/api/me/janma', { method: 'DELETE' }); setJ(null); setEdit(true) }

  if (j === undefined) return null
  const input: React.CSSProperties = { padding: '8px 10px', border: '1px solid #00000025', borderRadius: 8, fontSize: 14, background: 'white' }
  const inp = (bad?: string): React.CSSProperties => ({ ...input, borderColor: bad ? '#C62828' : '#00000025', width: '100%' })
  const lbl: React.CSSProperties = { fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4, minWidth: 0 }
  const fErr: React.CSSProperties = { fontSize: 12, color: '#C62828' }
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
      <form onSubmit={save} noValidate style={mode === 'birth' ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, alignItems: 'start' } : { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}>
        {mode === 'birth' ? (<>
          <label style={lbl}>{tr('Birth date')} *<input style={inp(fe.date)} type="date" min="1900-01-01" max="2100-12-31" value={f.date} onChange={e => setF({ ...f, date: e.target.value })} />{fe.date && <span style={fErr}>{fe.date}</span>}</label>
          <label style={lbl}>{tr('Birth time')} *<input style={inp(fe.time)} type="time" value={f.time} onChange={e => setF({ ...f, time: e.target.value })} />{fe.time && <span style={fErr}>{fe.time}</span>}</label>
          <label style={lbl}>{tr('Country of birth')} *<select style={inp()} value={f.country} onChange={e => { const c = BIRTH_COUNTRIES.find(x => x.name === e.target.value)!; setF({ ...f, country: c.name, tz: c.zones.length === 1 ? c.zones[0].tz : '', city: '' }) }}>{BIRTH_COUNTRIES.map(c => <option key={c.name} value={c.name}>{tr(c.name)}</option>)}</select></label>
          <label style={lbl}>{tr('City, town or village of birth')} *<input style={inp(fe.city)} list={f.country === 'India' ? 'dd-birth-cities' : undefined} value={f.city} placeholder={f.country === 'India' ? tr('e.g. Mumbai') : ''} autoComplete="off" onChange={e => setF({ ...f, city: e.target.value })} />{fe.city && <span style={fErr}>{fe.city}</span>}</label>
          {f.country === 'India' && <datalist id="dd-birth-cities">{CITIES.map(c => <option key={c.name} value={c.name} />)}</datalist>}
          {country.zones.length > 1 && <label style={lbl}>{tr('Time zone of that city')} *<select style={inp(fe.tz)} value={f.tz} onChange={e => setF({ ...f, tz: e.target.value })}><option value="">{tr('Choose…')}</option>{country.zones.map(z => <option key={z.tz} value={z.tz}>{tr(z.label)}</option>)}</select>{fe.tz && <span style={fErr}>{fe.tz}</span>}</label>}
          {off != null && f.city.trim().length >= 2 && <p style={{ flexBasis: '100%', fontSize: 12.5, color: 'var(--muted)', margin: 0 }}>{tr('Born at {time} local time in {city} ({offset}).', { time: f.time, city: f.city.trim(), offset: fmtOffset(off) })}</p>}
        </>) : (<>
          <label style={{ fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4 }}>{tr('Nakshatra')}<select style={input} value={f.nak} onChange={e => { const n = +e.target.value; setF({ ...f, nak: n, rashi: rashisForNak(n)[0] }) }}>{nakNames.map((n, i) => <option key={n} value={i}>{tr(n)}</option>)}</select></label>
          <label style={{ fontSize: 12.5, color: 'var(--muted)', display: 'grid', gap: 4 }}>{tr('Rashi (Moon sign)')}<select style={input} value={rOpts.includes(f.rashi) ? f.rashi : rOpts[0]} onChange={e => setF({ ...f, rashi: +e.target.value })}>{rOpts.map(r => <option key={r} value={r}>{tr(rashiNames[r])}</option>)}</select></label>
        </>)}
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', flexBasis: '100%', gridColumn: '1 / -1' }}>
          <button className="btn btn-primary" disabled={busy} style={{ padding: '8px 18px' }}>{tr(busy ? 'Saving…' : 'Show my day')}</button>
          {j && <button type="button" className="btn btn-ghost" onClick={() => setEdit(false)}>{tr('Cancel')}</button>}
        </div>
      </form>
      {err && <p role="alert" style={{ color: '#9B1C1C', fontSize: 13.5, marginTop: 10 }}>{err}</p>}
      <p style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 12 }}>{tr('Your birth place sets the local clock at the time of birth, including daylight saving abroad. We keep only your nakshatra and rashi, not your birth date, time or place.')}</p>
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
