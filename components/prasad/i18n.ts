// Display helpers for the Hindi prasad pages. Pure functions (no hooks, no cookies): safe on server and client.
// Scaling maths and diet logic always run on the English recipe; these only shape what is shown.
import { scaleLine, parseNumber, formatQty } from '@/lib/prasad/scale'
import { variantLabel, regionOf } from '@/lib/data/prasad/labels'
import type { IngredientGroup } from '@/lib/data/prasad/types'
import type { ShopLine } from '@/lib/prasad/merge'
import type { TFn } from '@/lib/i18n'

// ── quantity scaling for Hindi ingredient lines ("1 कप (150 ग्राम) चावल का आटा — नोट") ──
const NUM = String.raw`(?:\d+\s+\d\/\d|\d+\/\d+|\d+[½¼¾⅓⅔⅛⅜]|[½¼¾⅓⅔⅛⅜]|\d+(?:\.\d+)?)`
const RANGE = String.raw`${NUM}(?:\s*(?:–|-|to|से)\s*${NUM})?`

// Hindi unit word → English unit code understood by the scaling rules. Longest forms first.
const HI_UNIT: [string, string][] = [
  ['बड़े चम्मच', 'tbsp'], ['बड़ा चम्मच', 'tbsp'], ['टेबलस्पून', 'tbsp'],
  ['छोटे चम्मच', 'tsp'], ['छोटा चम्मच', 'tsp'], ['टीस्पून', 'tsp'],
  ['किलोग्राम', 'kg'], ['किलो', 'kg'], ['ग्राम', 'g'],
  ['मिलीलीटर', 'ml'], ['मिली', 'ml'], ['एमएल', 'ml'], ['लीटर', 'litres'],
  ['कप', 'cup'], ['चुटकी', 'pinch'], ['मुट्ठी', 'handful'],
  ['कलियाँ', 'cloves'], ['कलियां', 'cloves'], ['कली', 'clove'],
  ['टुकड़े', 'pieces'], ['टुकड़ा', 'piece'], ['डंडियाँ', 'sticks'], ['डंडी', 'stick'],
  ['टहनियाँ', 'sprigs'], ['टहनी', 'sprig'], ['पत्ते', 'leaves'], ['पत्ता', 'leaf'], ['फली', 'pod'], ['फलियाँ', 'pods'],
  ['इंच', 'inch'], ['सेमी', 'cm'],
]
const EN_UNIT = String.raw`cups?|tbsp|tsp|tablespoons?|teaspoons?|kg|g|gm|grams?|ml|l|litres?|liters?|oz|lb|pinch(?:es)?|handfuls?|cloves?|sticks?|sprigs?|leaves|leaf|pods?|pieces?|inch|cm`
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const UNIT_ALT = `${HI_UNIT.map(([h]) => esc(h)).join('|')}|${EN_UNIT}`
// A unit must not run on into another letter (\b does not work for Devanagari).
const END = String.raw`(?![A-Za-zऀ-ॿ])`
const HI_LEAD = new RegExp(String.raw`^(\s*)(${RANGE})(\s*)(?:(${UNIT_ALT})${END})?(\s*\([^)]*\))?`, 'i')
const HI_OF: Record<string, string> = { cup: 'कप', tbsp: 'बड़ा चम्मच', tsp: 'छोटा चम्मच', kg: 'किलो', g: 'ग्राम', ml: 'मिली', litres: 'लीटर' }

const isHindi = (u: string) => /[ऀ-ॿ]/.test(u)
const codeOf = (u: string) => (isHindi(u) ? HI_UNIT.find(([h]) => h === u)?.[1] || '' : u.toLowerCase())
const rangeParts = (r: string) => r.split(/\s*(?:–|-|\bto\b|से)\s*/i).map(parseNumber)

// Same conversion rules as lib/prasad/scale (tsp→tbsp at 3, tbsp→cup at 8, g→kg and ml→litres at 1000).
function scaleQty(nums: number[], code: string, factor: number): { qty: string; code: string; changed: boolean } {
  const s = nums.map(n => n * factor)
  const top = s[s.length - 1]
  if (/^(tsp|teaspoons?)$/.test(code) && top >= 3) return { qty: s.map(x => formatQty(x / 3, 'tbsp')).join('–'), code: 'tbsp', changed: true }
  if (/^(tbsp|tablespoons?)$/.test(code) && top >= 8) return { qty: s.map(x => formatQty(x / 16, 'cup')).join('–'), code: 'cup', changed: true }
  if (/^(g|gm|grams?)$/.test(code) && top >= 1000) return { qty: s.map(x => String(Math.round(x / 100) / 10)).join('–'), code: 'kg', changed: true }
  if (code === 'ml' && top >= 1000) return { qty: s.map(x => String(Math.round(x / 100) / 10)).join('–'), code: 'litres', changed: true }
  return { qty: s.map(x => formatQty(x, code)).join('–'), code, changed: false }
}
// Unit text to show: keep the translator's own word unless the unit changed (e.g. 4 छोटे चम्मच → 1⅓ बड़ा चम्मच).
const unitOut = (orig: string, sc: { code: string; changed: boolean }) => (!sc.changed ? orig : isHindi(orig) ? HI_OF[sc.code] || orig : sc.code)

function scaleHiParens(text: string, factor: number): string {
  return text.replace(/\(([^)]*)\)/g, (all, inner: string) => {
    const re = new RegExp(String.raw`(${RANGE})(\s*)(${UNIT_ALT})${END}`, 'gi')
    let changed = false
    const out = inner.replace(re, (m, r: string, sp: string, un: string) => {
      const code = codeOf(un)
      if (!code || /^(inch|cm)$/.test(code)) return m
      const ns = rangeParts(r)
      if (ns.some(n => !isFinite(n))) return m
      changed = true
      const sc = scaleQty(ns, code, factor)
      return `${sc.qty}${sp}${unitOut(un, sc)}`
    })
    return changed ? `(${out})` : all
  })
}

/** Scale a Hindi ingredient line. Returns null when its quantity cannot be read. */
export function scaleHiLine(line: string, factor: number): string | null {
  if (Math.abs(factor - 1) < 1e-9) return line
  const k = line.indexOf(' — ')
  const main = k > -1 ? line.slice(0, k) : line
  const note = k > -1 ? line.slice(k) : ''
  const m = main.match(HI_LEAD)
  if (!m) return null
  const nums = rangeParts(m[2])
  if (nums.some(n => !isFinite(n))) return null
  const unit = m[4] || ''
  const code = unit ? codeOf(unit) : ''
  if (/^(inch|cm)$/.test(code)) return null // a size, not an amount
  const sc = scaleQty(nums, code, factor)
  const head = `${m[1]}${sc.qty}${m[3]}${unit ? unitOut(unit, sc) : ''}`
  return scaleHiParens(`${head}${m[5] || ''}${main.slice(m[0].length)}`, factor) + note
}

/**
 * The line to show. English: the usual scaleLine. Hindi: the Hindi line with its own quantities scaled;
 * if the Hindi quantity cannot be read but the English one scales, the scaled English amount is shown in front.
 */
export function scaleLineL(en: string, hi: string | undefined, factor: number): string {
  if (!hi || hi === en) return scaleLine(en, factor)
  if (Math.abs(factor - 1) < 1e-9) return hi
  const out = scaleHiLine(hi, factor)
  if (out !== null) return out
  const enScaled = scaleLine(en, factor)
  if (enScaled === en) return hi
  // Quantity written later in the Hindi line ("कसा हुआ नारियल 1 कप"): scale the first amount+unit found.
  const k = hi.indexOf(' — ')
  const main = k > -1 ? hi.slice(0, k) : hi
  const any = new RegExp(String.raw`(^|[\s,])(${RANGE})(\s*)(${UNIT_ALT})${END}`, 'i').exec(main)
  if (any && !/^(inch|cm)$/.test(codeOf(any[4])) && codeOf(any[4])) {
    const at = any.index + any[1].length
    const scaled = scaleHiLine(main.slice(at), factor)
    if (scaled !== null) return main.slice(0, at) + scaled + (k > -1 ? hi.slice(k) : '')
  }
  const head = enScaled.split(' — ')[0].replace(/\s*\(.*$/, '').match(new RegExp(String.raw`^\s*(${RANGE})\s*(${EN_UNIT})?\b`, 'i'))
  if (!head) return hi
  const u = head[2] ? (HI_OF[codeOf(head[2]).replace(/s$/, '')] || HI_OF[codeOf(head[2])] || head[2]) : ''
  return `[${head[1]}${u ? ' ' + u : ''}] ${hi}`
}

/** Hindi line at the same position as an English one (null-safe when the translation differs in shape). */
export function lineAt(groups: IngredientGroup[] | undefined, gi: number, i: number): string | undefined {
  return groups?.[gi]?.items?.[i]
}

// ── version labels ──
interface V { id: string; region: string; title: string }
/** variantLabel, worked out on the English versions (so the "shared region" test is reliable), shown in the reader's language. */
export function variantLabelL(dishId: string, en: V[], v: V, vl: V, t: TFn): string {
  const label = variantLabel(dishId, en, v)
  if (vl === v) return label
  const k = label.indexOf(' · ')
  if (k < 0) return regionOf(vl)
  const short = label.slice(k + 3)
  return `${regionOf(vl)} · ${short === v.title.split(' (')[0] ? vl.title.split(' (')[0] : t(short)}`
}

// ── shopping list ──
/** "2 cups + 150 g" → "2 कप + 150 ग्राम" */
export function qtyL(q: string, t: TFn): string {
  return q
    .replace(/(\d[\d.½¼¾⅓⅔⅛]*|[½¼¾⅓⅔⅛])\s+(cups?|tbsp|tsp|kg|g|litres|ml)\b/g, (_, n: string, u: string) => `${n} ${t(u)}`)
    .replace(/^as needed$/, t('as needed'))
}

export function shoppingTextL(title: string, list: ShopLine[], t: TFn): string {
  const cats = Array.from(new Set(list.map(l => l.category)))
  const parts = [title, '']
  for (const c of cats) {
    parts.push(t(c).toUpperCase())
    for (const l of list.filter(x => x.category === c)) parts.push(`• ${l.name}${l.qty ? ' — ' + qtyL(l.qty, t) : ''}`)
    parts.push('')
  }
  parts.push(t('From DivyaDarshanam · divyadarshanam.org'))
  return parts.join('\n')
}

// ── dates written in English in the data ("21–30 October 2026") ──
const MONTHS: [RegExp, string][] = [
  [/\bJan(uary)?\b/g, 'जनवरी'], [/\bFeb(ruary)?\b/g, 'फ़रवरी'], [/\bMar(ch)?\b/g, 'मार्च'], [/\bApr(il)?\b/g, 'अप्रैल'],
  [/\bMay\b/g, 'मई'], [/\bJune?\b/g, 'जून'], [/\bJuly?\b/g, 'जुलाई'], [/\bAug(ust)?\b/g, 'अगस्त'],
  [/\bSep(t|tember)?\b/g, 'सितंबर'], [/\bOct(ober)?\b/g, 'अक्टूबर'], [/\bNov(ember)?\b/g, 'नवंबर'], [/\bDec(ember)?\b/g, 'दिसंबर'],
]
/** English month names → Hindi; digits and ranges are kept. */
export function monthsHi(s: string): string {
  return MONTHS.reduce((acc, [re, hi]) => acc.replace(re, hi), s)
}
