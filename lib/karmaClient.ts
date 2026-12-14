'use client'
import toast from 'react-hot-toast'
import { asLang, makeT, LANG_COOKIE } from '@/lib/i18n'

export interface KarmaResult { awarded?: number; label?: string; bonus?: { points: number; label: string } }

/** t() for code outside components: reads the language toggle cookie in the browser. */
const browserT = () => {
  let v: string | undefined
  try { v = document.cookie.split('; ').find(c => c.startsWith(LANG_COOKIE + '='))?.split('=')[1] } catch { /* no document */ }
  return makeT(asLang(v))
}

/** Show a small thank-you when points were earned. Does nothing if none were. */
export function showKarma(k?: KarmaResult | null) {
  if (!k?.awarded) return
  const t = browserT()
  toast.success(t('+{n} karma · {label}', { n: k.awarded, label: t(k.label || '') }), { id: 'karma-' + k.label, duration: 2600 })
  if (k.bonus) setTimeout(() => toast.success(t('+{n} karma · {label}', { n: k.bonus!.points, label: t(k.bonus!.label) }), { duration: 3200 }), 900)
}

export async function claimKarma(action: string, ref = '', dwell?: number): Promise<KarmaResult | null> {
  try {
    const r = await fetch('/api/karma', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ref, dwell }) })
    const j = await r.json()
    showKarma(j)
    return j
  } catch { return null }
}
