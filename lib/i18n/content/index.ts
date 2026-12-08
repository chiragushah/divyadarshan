// Hindi versions of the reference content. Logic (dates, diet tags, searches) always runs on the English
// objects; pages swap in the Hindi version only for display. Missing translations fall back to English.
import type { Lang } from '../index'
import type { Festival } from '@/lib/data/festivals'
import type { PrasadRecipe } from '@/lib/data/prasad'
import type { KuldeviEntry } from '@/lib/data/kuldevi'
import { textHash } from '../templeFields'
import { FEST_HI, DISH_HI, VARIANT_HI, KULDEVI_HI, TEMPLE_HI, FESTPRASAD_HI, MISC_HI, ENRICH_HI } from './hi.gen'

export function festivalL<T extends Festival | undefined>(f: T, lang: Lang): T {
  return (f && lang === 'hi' && FEST_HI[f.slug]) ? FEST_HI[f.slug] : f
}
export function recipeL<T extends PrasadRecipe | undefined>(r: T, lang: Lang): T {
  if (!r || lang !== 'hi') return r
  const d = DISH_HI[r.id]
  const variants = r.variants.map(v => VARIANT_HI[`${r.id}/${v.id}`] ?? v)
  return { ...r, ...(d || {}), variants } as T
}
export function kuldeviL<T extends KuldeviEntry | undefined>(k: T, lang: Lang): T {
  return (k && lang === 'hi' && KULDEVI_HI[k.slug]) ? KULDEVI_HI[k.slug] : k
}
/** Overlay Hindi text fields on a temple record (from the database). */
export function templeL<T extends { slug?: string } | null | undefined>(t: T, lang: Lang): T {
  if (!t || lang !== 'hi' || !t.slug || !TEMPLE_HI[t.slug]) return t
  const { _h, ...hi } = TEMPLE_HI[t.slug]
  // Long text is used only while the English it was translated from is unchanged; names and places always.
  if (_h && 'description' in t && _h !== textHash(t as any)) {
    const { name, city, state, deity, type } = hi
    return { ...t, ...Object.fromEntries(Object.entries({ name, city, state, deity, type }).filter(([, v]) => v)) }
  }
  // nearby_places[].type is a code the page groups by ('temple', 'nature'…): keep the English value.
  const en = (t as any).nearby_places
  if (Array.isArray(hi.nearby_places) && Array.isArray(en) && en.length === hi.nearby_places.length)
    hi.nearby_places = hi.nearby_places.map((p: any, i: number) => ({ ...p, type: en[i]?.type ?? p.type }))
  else if (Array.isArray(en)) delete hi.nearby_places
  return { ...t, ...hi }
}
export const hasHindi = { festival: (s: string) => !!FEST_HI[s], recipe: (s: string) => !!DISH_HI[s], temple: (s: string) => !!TEMPLE_HI[s] }

/** Prasad list for a festival (intro + notes); pass the English object from entriesForFestival(slug). */
export function festivalPrasadL<T>(slug: string, fp: T, lang: Lang): T {
  return (fp && lang === 'hi' && FESTPRASAD_HI[slug]) ? FESTPRASAD_HI[slug] : fp
}
/** Signature temple prasad notes for one temple slug. */
export function templePrasadL<T>(templeSlug: string, list: T, lang: Lang): T {
  return (list && lang === 'hi' && MISC_HI['temple-prasad']?.[templeSlug]) ? MISC_HI['temple-prasad'][templeSlug] : list
}
/** A naivedya shloka (title, when, meaning in Hindi; Devanagari and IAST unchanged). */
export function shlokaL<T extends { id: string } | undefined>(s: T, lang: Lang): T {
  return (s && lang === 'hi' && MISC_HI['shlokas']?.[s.id]) ? { ...s, ...MISC_HI['shlokas'][s.id] } : s
}
/** Ingredient glossary entry by key (english label and regional names in Hindi). */
export function glossaryL<T extends { key: string }>(g: T, lang: Lang): T {
  if (lang !== 'hi' || !Array.isArray(MISC_HI['glossary'])) return g
  const h = MISC_HI['glossary'].find((x: any) => x.key === g.key)
  return h ? { ...g, english: h.english, names: h.names } : g
}

/** Origin story and temples for a dish (from lib/data/prasad/enrichment). */
export function dishInfoL<T>(dish: string, info: T, lang: Lang): T {
  return (info && lang === 'hi' && ENRICH_HI[dish]?.info) ? ENRICH_HI[dish].info : info
}
/** Nutrition, fasting, Jain and sugar notes for one version (numbers unchanged). */
export function variantInfoL<T>(dish: string, variant: string, info: T, lang: Lang): T {
  return (info && lang === 'hi' && ENRICH_HI[dish]?.variants?.[variant]) ? ENRICH_HI[dish].variants[variant] : info
}
