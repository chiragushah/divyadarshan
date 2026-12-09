'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Mic, MicOff, Send, Volume2, VolumeX, ThumbsUp, ThumbsDown, Trash2, Square, ExternalLink, Loader2 } from 'lucide-react'
import { useT, useLang } from '@/lib/i18n/client'
import { YUKT_LANGS, isYuktLang, type YuktLang } from '@/lib/yukt/langs'

export const YUKT_IMAGE = '/yukt/yukt.png'

type Ln = { title: string; href: string }
type M = { role: 'user' | 'assistant'; content: string; id?: string; links?: Ln[]; sources?: Ln[]; rating?: number; error?: boolean }
type Status = { signedIn: boolean; enabled?: boolean; greeting?: string; left?: number; limit?: number; member?: boolean; voice?: { pitch: number; rate: number }; greetings?: Record<string, string>; cloudVoice?: boolean; speakLeft?: number }

const STORE = 'dd_yukt_chat_v1', SPEAK = 'dd_yukt_speak', YLANG = 'dd_yukt_lang'
const load = (): M[] => { try { const a = JSON.parse(localStorage.getItem(STORE) || '[]'); return Array.isArray(a) ? a.slice(-30) : [] } catch { return [] } }
const save = (m: M[]) => { try { localStorage.setItem(STORE, JSON.stringify(m.slice(-30))) } catch {} }

/** Yukt's face: the uploaded picture, or a drawn placeholder until one is added. */
export function YuktAvatar({ size = 44, speaking = false }: { size?: number; speaking?: boolean }) {
  const [img, setImg] = useState(true)
  return (
    <span aria-hidden style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'linear-gradient(135deg,#FFB547,#E0702A)', boxShadow: speaking ? '0 0 0 3px #FFD58A, 0 0 0 6px #F2A54A55' : '0 0 0 2px #fff', transition: 'box-shadow .3s' }}>
      {img ? <img src={YUKT_IMAGE} alt="" width={size} height={size} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={() => setImg(false)} />
        : <svg viewBox="0 0 64 64" width={size} height={size}>
            <circle cx="32" cy="34" r="17" fill="#F6CFA6" />
            <path d="M14 33c0-13 8-21 18-21s18 8 18 21c-3-6-8-10-11-10-4 4-12 6-21 6l-4 4z" fill="#2B1A12" />
            <circle cx="47" cy="22" r="5" fill="#2B1A12" /><circle cx="17" cy="22" r="5" fill="#2B1A12" />
            <circle cx="32" cy="27" r="1.6" fill="#C0392B" />
            <circle cx="26" cy="35" r="1.7" fill="#2B1A12" /><circle cx="38" cy="35" r="1.7" fill="#2B1A12" />
            <path d="M27 41c3 3 7 3 10 0" stroke="#8B3A2B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <circle cx="23" cy="39" r="2.3" fill="#F3A28C" opacity=".6" /><circle cx="41" cy="39" r="2.3" fill="#F3A28C" opacity=".6" />
          </svg>}
    </span>
  )
}

function plain(s: string) { return s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/[#_`>]/g, '').replace(/^\s*[-•]\s+/gm, '').replace(/\[(.+?)\]\(.+?\)/g, '$1') }
function Rich({ text }: { text: string }) {
  const lines = text.split('\n')
  return <>{lines.map((l, i) => {
    const li = /^\s*([-•*]|\d+\.)\s+/.test(l)
    const parts = l.replace(/^\s*([-•*]|\d+\.)\s+/, '').split(/(\*\*.+?\*\*)/g).map((p, k) => p.startsWith('**') && p.endsWith('**') ? <strong key={k}>{p.slice(2, -2)}</strong> : <span key={k}>{p}</span>)
    if (!l.trim()) return <div key={i} style={{ height: 6 }} />
    return <div key={i} style={li ? { display: 'flex', gap: 6, marginTop: 2 } : { marginTop: i ? 2 : 0 }}>{li && <span>•</span>}<span>{parts}</span></div>
  })}</>
}

export default function YuktChat({ compact = false, actions }: { compact?: boolean; actions?: React.ReactNode }) {
  const t = useT()
  const siteLang = useLang()
  const [lang, setLang] = useState<YuktLang>(siteLang === 'hi' ? 'hi' : 'en')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [status, setStatus] = useState<Status | null>(null)
  const [msgs, setMsgs] = useState<M[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [upgrade, setUpgrade] = useState(false)
  const [speakOn, setSpeakOn] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [listening, setListening] = useState(false)
  const [micOk, setMicOk] = useState(false)
  const [flag, setFlag] = useState<{ id: string; reason: string; note: string; err: string } | null>(null)
  const recRef = useRef<any>(null)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMsgs(load())
    try { const l = localStorage.getItem(YLANG); if (isYuktLang(l)) setLang(l) } catch {}
    try { setSpeakOn(localStorage.getItem(SPEAK) === '1') } catch {}
    setMicOk(typeof window !== 'undefined' && !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition))
    fetch('/api/yukt').then(r => r.json()).then(setStatus).catch(() => setStatus({ signedIn: false }))
    return () => { try { window.speechSynthesis?.cancel(); audioRef.current?.pause() } catch {} }
  }, [])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [msgs, busy])

  const deviceSpeak = useCallback((text: string) => {
    try {
      const ss = window.speechSynthesis; if (!ss) return
      ss.cancel()
      const u = new SpeechSynthesisUtterance(plain(text))
      const tag = YUKT_LANGS.find(l => l.id === lang)!.speech
      const want = tag.slice(0, 2)
      const voices = ss.getVoices()
      const female = /female|woman|heera|kalpana|swara|neerja|lekha|veena|aditi|raveena|zira|samantha|google हिन्दी|google uk english female/i
      const v = voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(want + '-in') && female.test(v.name)) || voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(want + '-in')) || voices.find(v => v.lang.toLowerCase().startsWith(want) && female.test(v.name)) || voices.find(v => v.lang.toLowerCase().startsWith(want))
      if (v) u.voice = v
      u.lang = tag
      u.pitch = status?.voice?.pitch ?? 1.45
      u.rate = status?.voice?.rate ?? 1.02
      u.onstart = () => setSpeaking(true); u.onend = () => setSpeaking(false); u.onerror = () => setSpeaking(false)
      ss.speak(u)
    } catch {}
  }, [lang, status])
  // Yukt's own voice when the service is set up and today's allowance is left; the device voice otherwise.
  const speak = useCallback(async (text: string) => {
    stopSpeaking()
    if (status?.cloudVoice && (status.speakLeft ?? 0) > 0) {
      try {
        setSpeaking(true)
        const r = await fetch('/api/yukt/speak', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) })
        if (r.ok) {
          const url = URL.createObjectURL(await r.blob())
          const au = new Audio(url); audioRef.current = au
          au.onended = au.onerror = () => { setSpeaking(false); URL.revokeObjectURL(url) }
          setStatus(s => s && { ...s, speakLeft: Math.max(0, Number(r.headers.get('X-Voice-Left') ?? (s.speakLeft ?? 1) - 1)) })
          await au.play(); return
        }
        if (r.status === 429) setStatus(s => s && { ...s, speakLeft: 0 })
      } catch {}
      setSpeaking(false)
    }
    deviceSpeak(text)
  }, [status, deviceSpeak])
  const stopSpeaking = () => { try { window.speechSynthesis?.cancel(); audioRef.current?.pause() } catch {}; setSpeaking(false) }
  const pickLang = (l: YuktLang) => { setLang(l); stopSpeaking(); try { localStorage.setItem(YLANG, l) } catch {} }

  async function ask(q: string, voice = false) {
    const text = q.trim()
    if (!text || busy) return
    if (text.length > 1000) { setErr(t('Please keep your question under 1,000 characters.')); return }
    setErr(''); setInput('')
    const next: M[] = [...msgs, { role: 'user', content: text }]
    setMsgs(next); save(next); setBusy(true)
    try {
      const r = await fetch('/api/yukt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.filter(m => !m.error).map(m => ({ role: m.role, content: m.content })), voice, ylang: lang }) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) { setUpgrade(!!j.upgrade); setErr(j.error || t('Yukt could not answer just now. Please try again in a minute.')); if (typeof j.left === 'number') setStatus(s => s && { ...s, left: j.left }); return }
      const done: M[] = [...next, { role: 'assistant', content: j.text, id: j.id, links: j.links, sources: j.sources }]
      setMsgs(done); save(done)
      setStatus(s => s && { ...s, left: j.left })
      if (speakOn || voice) speak(j.text)
    } catch { setErr(t('Yukt could not answer just now. Please try again in a minute.')) }
    finally { setBusy(false) }
  }

  function toggleMic() {
    if (listening) { try { recRef.current?.stop() } catch {}; return }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SR) return
    stopSpeaking()
    const rec = new SR()
    rec.lang = YUKT_LANGS.find(l => l.id === lang)!.speech
    rec.interimResults = true; rec.maxAlternatives = 1
    let finalText = ''
    rec.onresult = (e: any) => { let s = ''; for (let i = 0; i < e.results.length; i++) { s += e.results[i][0].transcript; if (e.results[i].isFinal) finalText = s } setInput(s) }
    rec.onerror = (e: any) => { setListening(false); if (e.error === 'not-allowed') setErr(t('Microphone access is blocked. Allow it in your browser settings, or type your question.')) }
    rec.onend = () => { setListening(false); if (finalText.trim()) ask(finalText, true) }
    recRef.current = rec
    try { rec.start(); setListening(true); setErr('') } catch { setListening(false) }
  }

  async function rate(m: M, rating: 1 | -1, feedback = '') {
    if (!m.id) return
    const r = await fetch('/api/yukt', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: m.id, rating, feedback }) })
    if (r.ok) { const n = msgs.map(x => x.id === m.id ? { ...x, rating } : x); setMsgs(n); save(n) }
  }

  const clear = () => { stopSpeaking(); setMsgs([]); save([]); setErr('') }
  const starters = [t('What is today’s panchang?'), t('Which festivals are coming up?'), t('Tell me about Kashi Vishwanath temple'), t('How do I earn karma points?'), t('How do I make modak for Ganesh Chaturthi?')]

  if (status && !status.signedIn) return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <YuktAvatar size={72} />
      <p style={{ marginTop: 12, fontWeight: 600 }}>{t('Sign in to talk to Yukt.')}</p>
      <Link href="/auth/signin?callbackUrl=/yukt" className="btn btn-primary" style={{ marginTop: 12, display: 'inline-block' }}>{t('Sign In')}</Link>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, background: '#FFFBF5' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderBottom: '1px solid #F0E2CF', background: 'linear-gradient(180deg,#FFF3E0,#FFFBF5)' }}>
        <YuktAvatar size={compact ? 40 : 48} speaking={speaking} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: '#7A2E0E' }}>{t('Yukt')}</div>
          <div style={{ fontSize: 12, color: '#8A6A55' }}>{busy ? t('Yukt is thinking…') : speaking ? t('Yukt is speaking…') : listening ? t('Listening…') : t('Your yatra helper')}</div>
        </div>
        <select aria-label={t('Language')} value={lang} onChange={e => pickLang(e.target.value as YuktLang)} style={{ border: '1px solid #E8D5BC', borderRadius: 8, background: '#fff', padding: '5px 6px', fontSize: 13, color: '#7A2E0E', maxWidth: 96 }}>{YUKT_LANGS.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}</select>
        <button type="button" title={speakOn ? t('Stop reading answers aloud') : t('Read answers aloud')} aria-pressed={speakOn} onClick={() => { const v = !speakOn; setSpeakOn(v); try { localStorage.setItem(SPEAK, v ? '1' : '0') } catch {}; if (!v) stopSpeaking() }} style={iconBtn(speakOn)}>{speakOn ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
        {msgs.length > 0 && <button type="button" title={t('Clear chat')} onClick={clear} style={iconBtn(false)}><Trash2 size={17} /></button>}
        {actions}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 14, minHeight: 0 }} aria-live="polite">
        {msgs.length === 0 && !compact && <img src="/yukt/yukt-scene.jpg" alt={t('Yukt at a temple at sunset')} style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: '46% 30%', borderRadius: 14, marginBottom: 6, maxHeight: compact ? 170 : 280 }} />}
        <Bubble who="yukt"><Rich text={status?.greetings?.[lang] || status?.greeting || t('Namaste! I am Yukt. Ask me about any temple, festival, today’s panchang, a prasad recipe, or your karma points. You can type, or tap the mic and speak.')} /></Bubble>
        {msgs.length === 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '6px 0 12px 46px' }}>
            {starters.map(s => <button key={s} type="button" onClick={() => ask(s)} style={{ fontSize: 13, padding: '6px 11px', borderRadius: 100, border: '1px solid #E9C9A0', background: '#fff', color: '#7A2E0E', cursor: 'pointer', fontWeight: 600 }}>{s}</button>)}
          </div>
        )}
        {msgs.map((m, i) => m.role === 'user'
          ? <div key={i} style={{ display: 'flex', justifyContent: 'flex-end', margin: '8px 0' }}><div style={{ background: '#8B1A1A', color: '#fff', padding: '9px 13px', borderRadius: '16px 16px 4px 16px', maxWidth: '82%', fontSize: 14.5, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{m.content}</div></div>
          : <Bubble key={i} who="yukt">
              <Rich text={m.content} />
              {!!m.links?.length && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>{m.links.map(l => <Link key={l.href} href={l.href} style={{ fontSize: 12.5, fontWeight: 700, color: '#8B1A1A', background: '#8B1A1A10', border: '1px solid #8B1A1A30', borderRadius: 100, padding: '3px 10px', textDecoration: 'none' }}>{l.title} →</Link>)}</div>}
              {!!m.sources?.length && <div style={{ marginTop: 8, fontSize: 12, color: '#8A6A55' }}>{t('From the web:')} {m.sources.map((s, k) => <a key={s.href} href={s.href} target="_blank" rel="noopener nofollow" style={{ color: '#8A6A55', marginLeft: k ? 8 : 4 }}>{s.title.slice(0, 40)} <ExternalLink size={10} style={{ verticalAlign: 'baseline' }} /></a>)}</div>}
              {m.id && <div style={{ display: 'flex', gap: 4, marginTop: 6, alignItems: 'center' }}>
                <button type="button" title={t('Read aloud')} onClick={() => speaking ? stopSpeaking() : speak(m.content)} style={miniBtn(false)}>{speaking ? <Square size={13} /> : <Volume2 size={14} />}</button>
                <button type="button" title={t('Helpful')} aria-pressed={m.rating === 1} onClick={() => rate(m, 1)} style={miniBtn(m.rating === 1)}><ThumbsUp size={14} /></button>
                <button type="button" title={t('Not right')} aria-pressed={m.rating === -1} onClick={() => setFlag({ id: m.id!, reason: '', note: '', err: '' })} style={miniBtn(m.rating === -1)}><ThumbsDown size={14} /></button>
                {m.rating === -1 && <span style={{ fontSize: 12, color: '#8A6A55' }}>{t('Thank you, our team will check this.')}</span>}
              </div>}
            </Bubble>)}
        {busy && <Bubble who="yukt"><span style={{ display: 'inline-flex', gap: 6, alignItems: 'center', color: '#8A6A55' }}><Loader2 size={15} className="animate-spin" /> {t('Yukt is thinking…')}</span></Bubble>}
        <div ref={endRef} />
      </div>

      {flag && (
        <form onSubmit={e => { e.preventDefault(); if (!flag.reason) { setFlag({ ...flag, err: t('Choose what was wrong.') }); return } if (flag.reason === 'other' && flag.note.trim().length < 5) { setFlag({ ...flag, err: t('Tell us a little more (at least 5 characters).') }); return } const m = msgs.find(x => x.id === flag.id); if (m) rate(m, -1, `${flag.reason}: ${flag.note.trim()}`); setFlag(null) }}
          style={{ borderTop: '1px solid #F0E2CF', padding: 12, background: '#fff', display: 'grid', gap: 8 }}>
          <strong style={{ fontSize: 14 }}>{t('What was wrong with this answer?')}</strong>
          <select value={flag.reason} onChange={e => setFlag({ ...flag, reason: e.target.value, err: '' })} style={field(!!flag.err && !flag.reason)}>
            <option value="">{t('Choose…')}</option>
            <option value="wrong">{t('The information is wrong')}</option>
            <option value="outdated">{t('It is out of date')}</option>
            <option value="unhelpful">{t('It did not answer my question')}</option>
            <option value="tone">{t('The tone was not right')}</option>
            <option value="other">{t('Something else')}</option>
          </select>
          <textarea rows={2} maxLength={400} placeholder={t('What should the answer have said? (optional)')} value={flag.note} onChange={e => setFlag({ ...flag, note: e.target.value, err: '' })} style={field(false)} />
          {flag.err && <span role="alert" style={{ fontSize: 12.5, color: '#C62828' }}>{flag.err}</span>}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost" onClick={() => setFlag(null)}>{t('Cancel')}</button>
            <button type="submit" className="btn btn-primary">{t('Send feedback')}</button>
          </div>
        </form>
      )}

      <form onSubmit={e => { e.preventDefault(); ask(input) }} style={{ borderTop: '1px solid #F0E2CF', padding: 10, background: '#fff' }}>
        {err && <p role="alert" style={{ fontSize: 13, color: '#C62828', margin: '0 4px 8px' }}>{err}{upgrade ? <> <Link href="/membership" style={{ color: '#8B1A1A', fontWeight: 700 }}>{t('See membership')}</Link></> : null}</p>}
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
          {micOk && <button type="button" onClick={toggleMic} title={listening ? t('Stop listening') : t('Speak your question')} aria-pressed={listening} style={{ ...iconBtn(listening), width: 44, height: 44, borderRadius: '50%', background: listening ? '#C62828' : '#FFF1E0', color: listening ? '#fff' : '#8B1A1A' }}>{listening ? <MicOff size={19} /> : <Mic size={19} />}</button>}
          <textarea value={input} onChange={e => setInput(e.target.value)} rows={1} maxLength={1000} placeholder={listening ? t('Listening…') : t('Ask Yukt anything…')}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(input) } }}
            style={{ flex: 1, resize: 'none', border: '1.5px solid #E9D5BC', borderRadius: 14, padding: '10px 12px', fontSize: 15, fontFamily: 'inherit', maxHeight: 120, minHeight: 44, background: '#FFFDF9' }} />
          <button type="submit" disabled={busy || !input.trim()} title={t('Send')} style={{ ...iconBtn(true), width: 44, height: 44, borderRadius: '50%', background: busy || !input.trim() ? '#D9C8B4' : '#8B1A1A', color: '#fff' }}><Send size={18} /></button>
        </div>
        {typeof status?.left === 'number' && <div style={{ fontSize: 11.5, color: '#A08A78', marginTop: 6, textAlign: 'center' }}>{t('{n} questions left today', { n: status.left })} · {t('Yukt can make mistakes; check timings with the temple.')}</div>}
      </form>
    </div>
  )
}

function Bubble({ who, children }: { who: 'yukt'; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 8, margin: '8px 0', alignItems: 'flex-start' }}>
      <YuktAvatar size={36} />
      <div style={{ background: '#fff', border: '1px solid #F0E2CF', padding: '10px 13px', borderRadius: '4px 16px 16px 16px', maxWidth: '85%', fontSize: 14.5, lineHeight: 1.55, color: '#2B1A12', overflowWrap: 'anywhere' }}>{children}</div>
    </div>
  )
}
const iconBtn = (on: boolean): React.CSSProperties => ({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 10, border: 'none', cursor: 'pointer', background: on ? '#FFE3C2' : 'transparent', color: '#8B1A1A', flexShrink: 0 })
const miniBtn = (on: boolean): React.CSSProperties => ({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, border: '1px solid #F0E2CF', cursor: 'pointer', background: on ? '#FFE3C2' : '#fff', color: '#8B1A1A' })
const field = (bad: boolean): React.CSSProperties => ({ width: '100%', padding: '8px 10px', borderRadius: 8, border: `1.5px solid ${bad ? '#C62828' : '#E9D5BC'}`, fontSize: 14, fontFamily: 'inherit' })
