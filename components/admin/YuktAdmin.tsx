'use client'
import { useEffect, useState } from 'react'
import { Loader2, X } from 'lucide-react'
import { C, Field, Pill, Section, inputStyle } from '@/components/shop/ui'
import { Bars, Donut, Kpi, Line } from '@/components/shop/charts'
import { YuktAvatar } from '@/components/yukt/YuktChat'

type Row = { day: string; lang: string; voice: boolean; tools: string[]; ok: boolean; rating: number; ms: number }
type Log = { _id: string; email: string; q: string; a?: string; feedback?: string; review?: string; review_note?: string; rating?: number; ok?: boolean; tools?: string[]; lang?: string; voice?: boolean; ms?: number; createdAt: string }
type Settings = { enabled: boolean; web_search: boolean; free_daily: number; member_daily: number; voice_pitch: number; voice_rate: number; cloud_voice: boolean; speak_free_daily: number; speak_member_daily: number; greeting_en: string; greeting_hi: string; extra_rules: string }
type Data = { daily: Row[]; flagged: Log[]; recent: Log[]; settings: Settings; voiceConfigured?: boolean }

const TOOL_LABEL: Record<string, string> = { none: 'No look-up', search_temples: 'Temple search', get_temple: 'Temple details', festival_info: 'Festival guide', upcoming_festivals: 'Upcoming festivals', panchang: 'Panchang', search_recipes: 'Recipes', my_account: 'Karma & membership', site_help: 'Site help', web_search: 'Web search' }
const STAGES = ['new', 'reviewing', 'fixed', 'wont_fix'] as const
const STAGE_LABEL: Record<string, string> = { new: 'New', reviewing: 'Reviewing', fixed: 'Fixed', wont_fix: 'Won’t fix' }
const card = { background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 }
const when = (d: string) => new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export default function YuktAdmin() {
  const [d, setD] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<'dash' | 'board' | 'recent' | 'settings'>('dash')
  const load = () => fetch('/api/admin/yukt').then(r => r.ok ? r.json() : Promise.reject()).then(setD).catch(() => setErr('Could not load Yukt data (admin sign-in needed).'))
  useEffect(() => { load() }, [])
  if (err) return <p role="alert" style={{ color: '#C62828' }}>{err}</p>
  if (!d) return <p style={{ color: C.muted, display: 'flex', gap: 8 }}><Loader2 size={16} className="animate-spin" /> Loading Yukt…</p>
  const open = d.flagged.filter(f => f.review === 'new' || f.review === 'reviewing').length
  const tabBtn = (k: typeof tab, label: string) => <button type="button" onClick={() => setTab(k)} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: tab === k ? C.crimson : 'transparent', color: tab === k ? 'white' : C.ink, fontWeight: 600, cursor: 'pointer' }}>{label}</button>
  return (
    <div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
        <YuktAvatar size={36} />
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>Yukt, the yatra helper</h2>
        <Pill tone={d.settings.enabled ? 'green' : 'red'}>{d.settings.enabled ? 'Answering' : 'Switched off'}</Pill>
        {open > 0 && <Pill tone="amber">{open} flagged answer{open > 1 ? 's' : ''} to review</Pill>}
      </div>
      <div style={{ display: 'flex', gap: 4, background: C.bg2, padding: 4, borderRadius: 10, width: 'fit-content', marginBottom: 16, flexWrap: 'wrap' }}>
        {tabBtn('dash', 'Dashboard')}{tabBtn('board', 'Answer review board')}{tabBtn('recent', 'Recent questions')}{tabBtn('settings', 'Settings')}
      </div>
      {tab === 'dash' && <Dashboard d={d} />}
      {tab === 'board' && <Board d={d} reload={load} />}
      {tab === 'recent' && <Recent d={d} />}
      {tab === 'settings' && <SettingsForm s={d.settings} reload={load} voiceConfigured={!!d.voiceConfigured} />}
    </div>
  )
}

function Dashboard({ d }: { d: Data }) {
  const [period, setPeriod] = useState(30)
  const [lang, setLang] = useState<string | null>(null)
  const [tool, setTool] = useState<string | null>(null)
  const [mode, setMode] = useState<string | null>(null)
  const since = new Date(Date.now() - period * 864e5).toISOString().slice(0, 10)
  const rows = d.daily.filter(r => r.day >= since && (!lang || r.lang === lang) && (!mode || (mode === 'voice') === r.voice) && (!tool || r.tools.includes(tool)))
  const total = rows.length
  const count = (f: (r: Row) => boolean) => rows.filter(f).length
  const failed = count(r => !r.ok), up = count(r => r.rating === 1), down = count(r => r.rating === -1)
  const byDay = (() => { const m = new Map<string, number>(); rows.forEach(r => m.set(r.day, (m.get(r.day) || 0) + 1)); return Array.from(m).sort().map(([x, y]) => ({ x: x.slice(5), y })) })()
  const byTool = (() => { const m = new Map<string, number>(); rows.forEach(r => r.tools.forEach(t => m.set(t, (m.get(t) || 0) + 1))); return Array.from(m).map(([k, v]) => ({ key: k, label: TOOL_LABEL[k] || k, value: v })).sort((a, b) => b.value - a.value) })()
  const byLang = [{ key: 'en', label: 'English', value: count(r => r.lang !== 'hi') }, { key: 'hi', label: 'Hindi', value: count(r => r.lang === 'hi') }].filter(x => x.value)
  const byMode = [{ key: 'typed', label: 'Typed', value: count(r => !r.voice) }, { key: 'voice', label: 'Spoken', value: count(r => r.voice) }].filter(x => x.value)
  const okRows = rows.filter(r => r.ok && r.ms)
  const avgMs = okRows.length ? okRows.reduce((a, r) => a + r.ms, 0) / okRows.length : 0
  const filters = [lang && (lang === 'hi' ? 'Hindi' : 'English'), tool && TOOL_LABEL[tool], mode && (mode === 'voice' ? 'Spoken' : 'Typed')].filter(Boolean)
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ ...card, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.muted2 }}>Period</span>
        {[[7, '7 days'], [30, '30 days'], [90, '90 days']].map(([v, l]) => <button key={v} type="button" onClick={() => setPeriod(v as number)} style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${C.border}`, background: period === v ? C.crimson : 'white', color: period === v ? 'white' : C.ink, fontWeight: 600, cursor: 'pointer' }}>{l}</button>)}
        {filters.length > 0 && <button type="button" onClick={() => { setLang(null); setTool(null); setMode(null) }} style={{ marginLeft: 'auto', border: 'none', background: 'none', color: C.crimson, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', gap: 4, alignItems: 'center' }}><X size={14} /> Clear filters: {filters.join(', ')}</button>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
        <Kpi label="Questions asked" value={total.toLocaleString('en-IN')} />
        <Kpi label="Answered" value={total ? `${Math.round(100 * (total - failed) / total)}%` : '—'} sub={`${failed} failed`} color={C.green} />
        <Kpi label="Rated helpful" value={up + down ? `${Math.round(100 * up / (up + down))}%` : '—'} sub={`${up} helpful · ${down} not right`} color={C.saffron} />
        <Kpi label="Average reply time" value={avgMs ? (avgMs / 1000).toFixed(1) + ' s' : '—'} color={C.purple} />
        <Kpi label="Spoken questions" value={total ? `${Math.round(100 * count(r => r.voice) / total)}%` : '—'} color={C.blue} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 12 }}>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Questions per day</h3><Line label="Questions" data={byDay} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>What Yukt looked up · click to filter</h3><Bars rows={byTool} active={tool} onPick={k => setTool(tool === k ? null : k)} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Language · click to filter</h3><Donut parts={byLang} active={lang} onPick={k => setLang(lang === k ? null : k)} /></div>
        <div style={card}><h3 style={{ fontWeight: 700, marginBottom: 8 }}>Typed or spoken · click to filter</h3><Donut parts={byMode} active={mode} onPick={k => setMode(mode === k ? null : k)} /></div>
      </div>
    </div>
  )
}

function Board({ d, reload }: { d: Data; reload: () => void }) {
  const [local, setLocal] = useState<Record<string, string>>({})
  const [drag, setDrag] = useState<string | null>(null)
  const [over, setOver] = useState<string | null>(null)
  const [ask, setAsk] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [openCard, setOpenCard] = useState<string | null>(null)
  const [msg, setMsg] = useState('')
  const stage = (x: Log) => local[x._id] || x.review || 'new'
  async function move(id: string, to: string, n?: string) {
    if (to === 'wont_fix' && !n) { setAsk(id); setNote(''); return }
    const prev = local[id]; setLocal(x => ({ ...x, [id]: to })); setMsg('')
    const r = await fetch('/api/admin/yukt', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, review: to, note: n }) })
    if (!r.ok) { setLocal(x => { const y = { ...x }; if (prev) y[id] = prev; else delete y[id]; return y }); setMsg((await r.json().catch(() => ({}))).error || 'Could not move'); return }
    setAsk(null); reload()
  }
  return (
    <div>
      <p style={{ fontSize: 13.5, color: C.muted, marginBottom: 10 }}>Answers people marked “not right”. Drag a card across as you check it. Fix wrong facts in the site data, or add guidance under Settings → Extra guidance. Won’t fix asks for a reason. Click a card to read the full answer.</p>
      {msg && <p role="alert" style={{ color: '#C62828', fontSize: 14, marginBottom: 8 }}>{msg}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(220px, 1fr))', gap: 10, overflowX: 'auto' }}>
        {STAGES.map(col => (
          <div key={col} onDragOver={e => { e.preventDefault(); setOver(col) }} onDragLeave={() => setOver(null)}
            onDrop={e => { e.preventDefault(); setOver(null); const x = d.flagged.find(y => y._id === drag); setDrag(null); if (x && stage(x) !== col) move(x._id, col) }}
            style={{ background: over === col ? '#FFF5E6' : C.bg2, borderRadius: 12, padding: 10, minHeight: 260, border: `1.5px dashed ${over === col ? C.saffron : 'transparent'}` }}>
            <div style={{ fontWeight: 700, marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>{STAGE_LABEL[col]} <span style={{ color: C.muted2 }}>{d.flagged.filter(x => stage(x) === col).length}</span></div>
            {d.flagged.filter(x => stage(x) === col).map(x => (
              <div key={x._id} draggable onDragStart={() => setDrag(x._id)} onDragEnd={() => { setDrag(null); setOver(null) }} onClick={() => setOpenCard(openCard === x._id ? null : x._id)}
                style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 10, padding: 10, marginBottom: 8, cursor: 'grab', fontSize: 13.5 }}>
                <div style={{ fontWeight: 700 }}>“{x.q.slice(0, 90)}{x.q.length > 90 ? '…' : ''}”</div>
                {x.feedback && <div style={{ color: '#C62828', marginTop: 4 }}>{x.feedback}</div>}
                <div style={{ color: C.muted2, marginTop: 4, fontSize: 12 }}>{when(x.createdAt)} · {x.lang === 'hi' ? 'Hindi' : 'English'}{x.tools?.length ? ' · ' + x.tools.map(t => TOOL_LABEL[t] || t).join(', ') : ''}</div>
                {openCard === x._id && <div style={{ marginTop: 8, padding: 8, background: C.bg2, borderRadius: 8, whiteSpace: 'pre-wrap', fontSize: 13 }}>{x.a || '(no answer)'}{x.review_note ? `\n\nTeam note: ${x.review_note}` : ''}</div>}
              </div>
            ))}
          </div>
        ))}
      </div>
      {ask && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: '#0006', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ background: 'white', borderRadius: 14, padding: 20, width: 'min(440px, 92vw)' }}>
            <h3 style={{ fontWeight: 700, fontSize: 18 }}>Won’t fix</h3>
            <Field label="Why not?" required><textarea value={note} onChange={e => setNote(e.target.value)} rows={3} style={inputStyle(false)} /></Field>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
              <button type="button" className="btn btn-ghost" onClick={() => setAsk(null)}>Cancel</button>
              <button type="button" className="btn btn-primary" disabled={note.trim().length < 3} onClick={() => move(ask, 'wont_fix', note.trim())}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Recent({ d }: { d: Data }) {
  const [q, setQ] = useState('')
  const rows = d.recent.filter(r => !q || (r.q + ' ' + (r.a || '')).toLowerCase().includes(q.toLowerCase()))
  return (
    <div style={card}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10, flexWrap: 'wrap' }}>
        <h3 style={{ fontWeight: 700 }}>Last 100 questions</h3>
        <input placeholder="Filter by words" value={q} onChange={e => setQ(e.target.value)} style={{ ...inputStyle(false), maxWidth: 260 }} />
        <span style={{ fontSize: 12.5, color: C.muted2 }}>Kept for 90 days, then deleted automatically.</span>
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {rows.map(r => (
          <details key={r._id} style={{ borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
            <summary style={{ cursor: 'pointer', fontSize: 14 }}>
              <strong>{r.q.slice(0, 120)}</strong> <span style={{ color: C.muted2, fontSize: 12 }}>· {when(r.createdAt)} · {r.email.replace(/^(.).*(@.*)$/, '$1•••$2')}{r.voice ? ' · spoken' : ''}{r.ok === false ? ' · failed' : ''}{r.rating === 1 ? ' · 👍' : r.rating === -1 ? ' · 👎' : ''}</span>
            </summary>
            <div style={{ margin: '6px 0 4px', fontSize: 13.5, color: C.ink, whiteSpace: 'pre-wrap', background: C.bg2, padding: 10, borderRadius: 8 }}>{r.a || '(no answer)'}</div>
            <div style={{ fontSize: 12, color: C.muted2 }}>{r.tools?.length ? 'Looked up: ' + r.tools.map(t => TOOL_LABEL[t] || t).join(', ') : 'No look-up'}{r.ms ? ` · ${(r.ms / 1000).toFixed(1)} s` : ''}</div>
          </details>
        ))}
        {!rows.length && <p style={{ color: C.muted }}>No questions yet.</p>}
      </div>
    </div>
  )
}

function SettingsForm({ s, reload, voiceConfigured }: { s: Settings; reload: () => void; voiceConfigured: boolean }) {
  const [f, setF] = useState<any>({ ...s })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k: string, v: any) => { setF((x: any) => ({ ...x, [k]: v })); setErrors(e => { const n = { ...e }; delete n[k]; return n }) }
  function preview() {
    try {
      const u = new SpeechSynthesisUtterance('Namaste! I am Yukt. Shall I tell you about today’s panchang?')
      u.lang = 'en-IN'; u.pitch = Number(f.voice_pitch); u.rate = Number(f.voice_rate)
      const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('en-IN')); if (v) u.voice = v
      speechSynthesis.cancel(); speechSynthesis.speak(u)
    } catch {}
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg('')
    const er: Record<string, string> = {}
    const fd = Number(f.free_daily), md = Number(f.member_daily)
    if (!Number.isInteger(fd) || fd < 0 || fd > 500) er.free_daily = '0 to 500'
    if (!Number.isInteger(md) || md < 1 || md > 2000) er.member_daily = '1 to 2,000'
    else if (md < fd) er.member_daily = 'Should be at least the free limit'
    const sf = Number(f.speak_free_daily), sm = Number(f.speak_member_daily)
    if (!Number.isInteger(sf) || sf < 0 || sf > 200) er.speak_free_daily = '0 to 200'
    if (!Number.isInteger(sm) || sm < 0 || sm > 1000) er.speak_member_daily = '0 to 1,000'
    else if (sm < sf) er.speak_member_daily = 'Should be at least the free limit'
    if (String(f.greeting_en).trim().length < 10) er.greeting_en = 'At least 10 characters'
    if (String(f.greeting_hi).trim().length < 10) er.greeting_hi = 'At least 10 characters'
    if (String(f.extra_rules || '').length > 2000) er.extra_rules = 'Up to 2,000 characters'
    setErrors(er); if (Object.keys(er).length) { setMsg('Please check the highlighted fields.'); return }
    setBusy(true)
    const r = await fetch('/api/admin/yukt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
    const j = await r.json().catch(() => ({})); setBusy(false)
    if (!r.ok) { setErrors(j.errors || {}); setMsg(j.error || 'Could not save'); return }
    setMsg('Saved. Yukt uses these settings from her next answer.'); reload()
  }
  return (
    <form onSubmit={submit} noValidate style={{ maxWidth: 820 }}>
      <Section n={1} title="On or off" sub="Switch Yukt off if something goes wrong; the button disappears for everyone." done>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600 }}><input type="checkbox" checked={!!f.enabled} onChange={e => set('enabled', e.target.checked)} /> Yukt is answering questions</label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, marginTop: 8 }}><input type="checkbox" checked={!!f.web_search} onChange={e => set('web_search', e.target.checked)} /> Allow web search for questions the site cannot answer</label>
      </Section>
      <Section n={2} title="Daily question limits" sub="Each person’s limit resets at midnight India time." done={!errors.free_daily && !errors.member_daily}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, alignItems: 'start' }}>
          <Field label="Free account, per day" required error={errors.free_daily}><input inputMode="numeric" value={f.free_daily} onChange={e => set('free_daily', e.target.value.replace(/\D/g, ''))} style={inputStyle(!!errors.free_daily)} /></Field>
          <Field label="Member, per day" required error={errors.member_daily}><input inputMode="numeric" value={f.member_daily} onChange={e => set('member_daily', e.target.value.replace(/\D/g, ''))} style={inputStyle(!!errors.member_daily)} /></Field>
        </div>
      </Section>
      <Section n={3} title="Greeting" sub="The first thing Yukt says when the chat opens." done={!errors.greeting_en && !errors.greeting_hi}>
        <Field label="English" required error={errors.greeting_en}><textarea rows={3} value={f.greeting_en} onChange={e => set('greeting_en', e.target.value)} style={inputStyle(!!errors.greeting_en)} /></Field>
        <div style={{ marginTop: 10 }}><Field label="Hindi" required error={errors.greeting_hi}><textarea rows={3} value={f.greeting_hi} onChange={e => set('greeting_hi', e.target.value)} style={inputStyle(!!errors.greeting_hi)} /></Field></div>
      </Section>
      <Section n={4} title="Voice" sub="Higher pitch sounds younger. Each phone and browser has its own voices, so it sounds a little different on each." done>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, alignItems: 'end' }}>
          <Field label={`Pitch: ${Number(f.voice_pitch).toFixed(2)}`}><input type="range" min={0.8} max={2} step={0.05} value={f.voice_pitch} onChange={e => set('voice_pitch', Number(e.target.value))} /></Field>
          <Field label={`Speed: ${Number(f.voice_rate).toFixed(2)}`}><input type="range" min={0.7} max={1.4} step={0.02} value={f.voice_rate} onChange={e => set('voice_rate', Number(e.target.value))} /></Field>
          <button type="button" className="btn btn-ghost" onClick={preview}>Play a sample</button>
        </div>
      </Section>
      <Section n={5} title="Yukt’s own voice" sub="Speaks answers in the cloned voice in English, Hindi, Gujarati and Marathi. Each clip costs a little, so spoken answers are limited per person per day. When the limit is reached or the service is off, the phone’s own voice is used." done={!errors.speak_free_daily && !errors.speak_member_daily}>
        <p style={{ fontSize: 14, marginBottom: 10, fontWeight: 600, color: voiceConfigured ? '#166534' : '#B45309' }}>{voiceConfigured ? 'Voice service is connected.' : 'Voice service is not connected yet. Add ELEVENLABS_API_KEY and YUKT_VOICE_ID in Vercel, then redeploy.'}</p>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 600, marginBottom: 10 }}><input type="checkbox" checked={!!f.cloud_voice} onChange={e => set('cloud_voice', e.target.checked)} /> Use Yukt’s own voice when available</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, alignItems: 'start' }}>
          <Field label="Free account, spoken answers per day" error={errors.speak_free_daily}><input inputMode="numeric" value={f.speak_free_daily} onChange={e => set('speak_free_daily', e.target.value.replace(/\D/g, ''))} style={inputStyle(!!errors.speak_free_daily)} /></Field>
          <Field label="Member, spoken answers per day" error={errors.speak_member_daily}><input inputMode="numeric" value={f.speak_member_daily} onChange={e => set('speak_member_daily', e.target.value.replace(/\D/g, ''))} style={inputStyle(!!errors.speak_member_daily)} /></Field>
        </div>
      </Section>
      <Section n={6} title="Extra guidance" sub="Facts or rules Yukt should follow, one per line. Use this to correct answers from the review board.">
        <Field label="Guidance" error={errors.extra_rules} hint={`${String(f.extra_rules || '').length} / 2,000`}><textarea rows={5} value={f.extra_rules || ''} placeholder={'e.g. Kedarnath opens in May; always tell people to check the date on the Shri Badarinath-Kedarnath Temple Committee site.'} onChange={e => set('extra_rules', e.target.value)} style={inputStyle(!!errors.extra_rules)} /></Field>
      </Section>
      {msg && <p role="status" style={{ fontSize: 14, marginBottom: 10, color: msg.startsWith('Saved') ? '#166534' : '#C62828' }}>{msg}</p>}
      <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save settings'}</button>
    </form>
  )
}
