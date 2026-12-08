// Language support. English text is the key; Hindi comes from lib/i18n/hi/*.ts. Anything not yet translated shows in English.
import { HI } from './dict'

export type Lang = 'en' | 'hi'
export const LANGS: Lang[] = ['en', 'hi']
export const LANG_COOKIE = 'dd_lang'
export const asLang = (v: unknown): Lang => (v === 'hi' ? 'hi' : 'en')

export type Vars = Record<string, string | number>
export type TFn = (text: string, vars?: Vars) => string

const fill = (s: string, vars?: Vars) => vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s

export function translate(lang: Lang, text: string, vars?: Vars): string {
  return fill(lang === 'hi' ? (HI[text] ?? text) : text, vars)
}
export const makeT = (lang: Lang): TFn => (text, vars) => translate(lang, text, vars)

/** Indian-style number in the reader's language (digits stay Western, as most Hindi sites do). */
export const fmtNum = (n: number) => n.toLocaleString('en-IN')

/** Date in the reader's language, e.g. "8 दिसंबर 2026". */
export function fmtDate(d: Date, lang: Lang, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  return d.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { timeZone: 'Asia/Kolkata', ...opts })
}
