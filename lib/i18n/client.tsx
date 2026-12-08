'use client'
import { createContext, useContext, useMemo } from 'react'
import { makeT, type Lang, type TFn } from './index'

const Ctx = createContext<Lang>('en')
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>
}
export const useLang = () => useContext(Ctx)
/** t() for client components. */
export function useT(): TFn {
  const lang = useLang()
  return useMemo(() => makeT(lang), [lang])
}
