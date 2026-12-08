import { cookies } from 'next/headers'
import { asLang, makeT, LANG_COOKIE, type Lang, type TFn } from './index'

/** The reader's language, from the toggle cookie. Use in server components and route handlers. */
export function getLang(): Lang {
  // No try/catch: Next needs to see cookies() throw during static rendering so the page is rendered per request.
  return asLang(cookies().get(LANG_COOKIE)?.value)
}
export function getT(): TFn { return makeT(getLang()) }
