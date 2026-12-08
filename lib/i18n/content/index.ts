// Hindi versions of the reference content. Logic (dates, diet tags, searches) always runs on the English
// objects; pages swap in the Hindi version only for display. Missing translations fall back to English.
import type { Lang } from '../index'
import type { Festival } from '@/lib/data/festivals'
import type { PrasadRecipe } from '@/lib/data/prasad'
import type { KuldeviEntry } from '@/lib/data/kuldevi'
import { textHash } from '../templeFields'
import { FEST_HI, DISH_HI, VARIANT_HI, KULDEVI_HI, TEMPLE_HI } from './hi.gen'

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
  return { ...t, ...hi }
}
export const hasHindi = { festival: (s: string) => !!FEST_HI[s], recipe: (s: string) => !!DISH_HI[s], temple: (s: string) => !!TEMPLE_HI[s] }
