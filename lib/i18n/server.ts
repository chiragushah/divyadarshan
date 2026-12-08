import { cookies } from 'next/headers'
import { asLang, makeT, LANG_COOKIE, type Lang, type TFn } from './index'

/** The reader's language, from the toggle cookie. Use in server components and route handlers. */
export function getLang(): Lang {
  try { return asLang(cookies().get(LANG_COOKIE)?.value) } catch { return 'en' }
}
export function getT(): TFn { return makeT(getLang()) }
