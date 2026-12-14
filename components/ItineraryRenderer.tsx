'use client'
import { Footprints, Hotel, Landmark, Lightbulb, MapPin, Moon, Sun, Sunrise, Sunset, TrainFront, UtensilsCrossed, Wallet } from 'lucide-react'
import { useT } from '@/lib/i18n/client'
import { vegOnly } from '@/lib/ai/vegOnly'

interface Props { text: string }

// ---- Reading the AI's text -------------------------------------------------------------------------------
// The model's markdown is not always tidy (### headings, tables, bold that spans a line), so this reads it
// the way a markdown viewer would and lays it out in cards.
type Piece =
  | { k: 'bullet'; label: string; text: string }
  | { k: 'para'; text: string }
  | { k: 'sub'; text: string }
  | { k: 'table'; head: string[]; rows: string[][] }
interface Section { kind: 'intro' | 'day' | 'tips' | 'cost' | 'other'; title: string; num?: number; pieces: Piece[] }

const DAY_RE = /^(?:day|दिन)\s*(\d+)\s*[:\-–—.]?\s*(.*)$/i
const DAY_PLAIN_RE = /^(?:day|दिन)\s*\d+\s*[:\-–—.]\s*\S/i
const TIPS_RE = /^(tips|important|things to know|notes?|dress|do note|remember|before you|सुझाव|ज़रूरी|जरूरी|ध्यान दें|टिप्स|नोट)/i
const COST_RE = /^(total estimated|estimated budget|total cost|budget|cost|expense|ख़र्च|खर्च|कुल ख़र्च|कुल खर्च|बजट|अनुमानित)/i
// "0 km" / "0 min" carry no information; drop them and tidy the brackets left behind
const stripZero = (s: string) => s
  .replace(/(^|[\s(,;])0(?:\.0+)?\s*(?:km|kms|min|mins|minutes?)\b\s*[,;]?/gi, '$1')
  .replace(/\(\s*[,;]?\s*\)/g, '')
  .replace(/\(\s*[,;]\s*/g, '(').replace(/\s*[,;]\s*\)/g, ')')
  .replace(/\(\s+/g, '(').replace(/\s+\)/g, ')')
  .replace(/\s+([,.;])/g, '$1').replace(/ {2,}/g, ' ')
const plain = (s: string) => s.replace(/\*\*/g, '').replace(/__/g, '').replace(/^#+\s*/, '').replace(/[*_`]+$/g, '').trim()

function cells(line: string) { return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim()) }

function parse(raw: string): Section[] {
  const lines = raw.replace(/\r/g, '').split('\n')
  const sections: Section[] = []
  let cur: Section = { kind: 'intro', title: '', pieces: [] }
  const push = () => { if (cur.pieces.length || cur.kind !== 'intro') sections.push(cur) }
  for (let i = 0; i < lines.length; i++) {
    const line = stripHash(stripZero(lines[i].trim()))
    if (!line || /^[-_*]{3,}$/.test(line)) continue
    // a table: header row, separator row, body rows
    if (line.startsWith('|') && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const head = cells(line); const rows: string[][] = []; i += 2
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(cells(lines[i])); i++ }
      i--; cur.pieces.push({ k: 'table', head, rows }); continue
    }
    if (line.startsWith('|')) { const c = cells(line).filter(Boolean); if (c.length && !/^:?-+:?$/.test(c[0])) cur.pieces.push({ k: 'para', text: c.join(' · ') }); continue }
    const heading = /^#{1,6}\s+/.test(line) ? plain(line) : (/^\*\*[^*]+\*\*:?\s*$/.test(line) ? plain(line).replace(/:$/, '') : '')
    const dayHere = heading ? DAY_RE.exec(heading) : (/^\*\*\s*(?:day|दिन)\s*\d+/i.test(line) || DAY_PLAIN_RE.test(line) ? DAY_RE.exec(plain(line)) : null)
    if (dayHere) { push(); cur = { kind: 'day', num: +dayHere[1], title: dayHere[2].trim(), pieces: [] }; continue }
    if (heading) {
      // a short heading inside a day (### Morning) stays inside the card; top-level ones start a new section
      if (cur.kind === 'day' && /^#{4,}\s/.test(line)) { cur.pieces.push({ k: 'sub', text: heading }); continue }
      push(); cur = { kind: COST_RE.test(heading) ? 'cost' : TIPS_RE.test(heading) ? 'tips' : 'other', title: heading, pieces: [] }; continue
    }
    // "**Total Estimated Budget:** ₹12,000" style lines
    const kv = /^\*\*([^*]+?):?\*\*:?\s*(.+)$/.exec(line)
    if (kv && COST_RE.test(kv[1])) { push(); cur = { kind: 'cost', title: plain(kv[1]), pieces: [{ k: 'para', text: kv[2] }] }; continue }
    const b = /^(?:[-•*▸→✓]|\d+[.)])\s+(.*)$/.exec(line)
    const body = b ? b[1] : line
    const lab = /^\**([^:*|]{1,40}?):\**\s+(.*)$/.exec(body) || /^\*\*([^*]{1,40})\*\*\s*[:–-]\s*(.*)$/.exec(body)
    if (b || lab) cur.pieces.push({ k: 'bullet', label: lab ? plain(lab[1]) : '', text: (lab ? lab[2] : body).trim() })
    else cur.pieces.push({ k: 'para', text: line })
  }
  push()
  return sections
}

// bold **text** and italic *text*; leftover stars never show
function inline(text: string) {
  const out: any[] = []; const re = /\*\*([^*]+?)\*\*|\*([^*\s][^*]*?)\*/g; let last = 0, m: RegExpExecArray | null, n = 0
  const clean = (s: string) => s.replace(/\*+/g, '')
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(clean(text.slice(last, m.index)))
    out.push(m[1] ? <strong key={n++} style={{ color: 'var(--crimson)', fontWeight: 600 }}>{m[1]}</strong> : <em key={n++}>{m[2]}</em>)
    last = re.lastIndex
  }
  if (last < text.length) out.push(clean(text.slice(last)))
  return out
}

const TIME_RE = /^(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)\b/i
const stripHash = (s: string) => s.replace(/\s#{2,6}\s*(?=\S|$)/g, ' ').replace(/\s#{2,6}$/g, '')
function icon(label: string) {
  const l = label.toLowerCase()
  const tm = TIME_RE.exec(label.trim())
  if (tm) { let h = +tm[1] % 12; if (/pm/i.test(tm[3])) h += 12; return h < 11 ? <Sunrise size={16} /> : h < 16 ? <Sun size={16} /> : h < 19 ? <Sunset size={16} /> : <Moon size={16} /> }
  if (/morning|dawn|sunrise|सुबह|प्रातः/.test(l)) return <Sunrise size={16} />
  if (/afternoon|noon|दोपहर/.test(l)) return <Sun size={16} />
  if (/evening|sunset|aarti|शाम|आरती/.test(l)) return <Sunset size={16} />
  if (/night|रात/.test(l)) return <Moon size={16} />
  if (/stay|hotel|lodge|check|ठहर|रुक|होटल/.test(l)) return <Hotel size={16} />
  if (/train|flight|bus|travel|transport|ट्रेन|बस|यात्रा/.test(l)) return <TrainFront size={16} />
  if (/food|eat|breakfast|lunch|dinner|prasad|snack|भोजन|नाश्त|प्रसाद/.test(l)) return <UtensilsCrossed size={16} />
  if (/trek|walk|hike|पैदल/.test(l)) return <Footprints size={16} />
  if (/tip|सुझाव/.test(l)) return <Lightbulb size={16} />
  if (/cost|budget|₹|ख़र्च|खर्च|बजट/.test(l)) return <Wallet size={16} />
  if (/temple|darshan|puja|मंदिर|दर्शन|पूजा/.test(l)) return <Landmark size={16} />
  return <MapPin size={16} />
}

const DAY_COLORS = [
  { bg: '#FFF5F5', border: '#FFCCCC', accent: '#8B1A1A', light: '#FDE8E8' },
  { bg: '#FFF8F0', border: '#FFD9B3', accent: '#C0570A', light: '#FDEBD0' },
  { bg: '#F0FDF4', border: '#BBF7D0', accent: '#15803D', light: '#DCFCE7' },
  { bg: '#F0F7FF', border: '#BFDBFE', accent: '#1D4ED8', light: '#DBEAFE' },
  { bg: '#FAF5FF', border: '#E9D5FF', accent: '#7C3AED', light: '#EDE9FE' },
  { bg: '#FFF0F9', border: '#FBCFE8', accent: '#BE185D', light: '#FCE7F3' },
  { bg: '#F0FDFA', border: '#99F6E4', accent: '#0F766E', light: '#CCFBF1' },
]

function Pieces({ pieces, accent, ink, withIcons }: { pieces: Piece[]; accent: string; ink: string; withIcons?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {pieces.map((p, j) => {
        if (p.k === 'table') return (
          <div key={j} style={{ overflowX: 'auto' }}>
            <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13.5, color: ink }}>
              <thead><tr>{p.head.map((h, c) => <th key={c} style={{ textAlign: 'left', padding: '7px 10px', borderBottom: `2px solid ${accent}`, color: accent, whiteSpace: 'nowrap' }}>{inline(h)}</th>)}</tr></thead>
              <tbody>{p.rows.map((r, ri) => <tr key={ri}>{p.head.map((_, c) => <td key={c} style={{ padding: '7px 10px', borderBottom: '1px solid rgba(0,0,0,.08)', verticalAlign: 'top' }}>{inline(r[c] || '')}</td>)}</tr>)}</tbody>
            </table>
          </div>)
        if (p.k === 'sub') return <div key={j} style={{ fontWeight: 700, fontSize: 14, color: accent }}>{inline(p.text)}</div>
        if (p.k === 'para') return <p key={j} style={{ fontSize: 14, color: ink, lineHeight: 1.65, margin: 0 }}>{inline(p.text)}</p>
        if (withIcons && TIME_RE.test(p.label)) return (
          <div key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ flexShrink: 0, minWidth: 74, fontSize: 12.5, fontWeight: 700, color: accent, background: 'rgba(255,255,255,.75)', border: `1px solid ${accent}33`, borderRadius: 999, padding: '3px 10px', textAlign: 'center', marginTop: 1 }}>{p.label}</span>
            <span style={{ fontSize: 14, color: ink, lineHeight: 1.65 }}>{inline(p.text)}</span>
          </div>)
        return (
          <div key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ flexShrink: 0, marginTop: 2, display: 'inline-flex', color: accent }}>{withIcons ? icon(p.label) : <span style={{ fontSize: 12, marginTop: 1 }}>▸</span>}</span>
            <span style={{ fontSize: 14, color: ink, lineHeight: 1.65 }}>
              {p.label && <strong style={{ fontWeight: 700, color: ink }}>{p.label}: </strong>}{inline(p.text)}
            </span>
          </div>)
      })}
    </div>
  )
}

export default function ItineraryRenderer({ text }: Props) {
  const t = useT()
  const sections = parse(vegOnly(text))
  if (!sections.length) return null
  let dayNo = 0
  return (
    <div style={{ fontFamily: 'var(--font-sans)', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {sections.map((s, i) => {
        if (s.kind === 'intro') return <div key={i} style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}><Pieces pieces={s.pieces} accent="var(--crimson)" ink="var(--muted)" /></div>
        if (s.kind === 'day') {
          const col = DAY_COLORS[dayNo++ % DAY_COLORS.length]
          return (
            <div key={i} style={{ border: `1.5px solid ${col.border}`, borderRadius: 12, overflow: 'hidden', background: col.bg }}>
              <div style={{ background: col.light, borderBottom: `1.5px solid ${col.border}`, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: col.accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 700, flexShrink: 0 }}>{s.num}</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: col.accent, opacity: 0.7 }}>{t('Day {n}', { n: s.num })}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 600, color: '#111', lineHeight: 1.2 }}>{plain(s.title) || t('Day {n}', { n: s.num })}</div>
                </div>
              </div>
              <div style={{ padding: '14px 20px' }}><Pieces pieces={s.pieces} accent={col.accent} ink="#333" withIcons /></div>
            </div>)
        }
        const tone = s.kind === 'tips' ? { bd: '#FDE68A', bar: '#F59E0B', bg: '#FFFBEB', title: '#92400E', ink: '#78350F', ic: <Lightbulb size={14} /> }
          : s.kind === 'cost' ? { bd: '#BBF7D0', bar: '#16A34A', bg: '#F0FDF4', title: '#166534', ink: '#14532D', ic: <Wallet size={14} /> }
          : { bd: '#E5E7EB', bar: '#8B1A1A', bg: '#FFFFFF', title: '#7A2E0E', ink: '#333', ic: icon(s.title) }
        return (
          <div key={i} style={{ border: `1.5px solid ${tone.bd}`, borderLeft: `4px solid ${tone.bar}`, borderRadius: 10, background: tone.bg, padding: '14px 18px' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: tone.title, marginBottom: 10, display: 'inline-flex', alignItems: 'center', gap: 6 }}>{tone.ic} {s.title}</div>
            <Pieces pieces={s.pieces} accent={tone.bar} ink={tone.ink} />
          </div>)
      })}
    </div>
  )
}
