'use client'
import toast from 'react-hot-toast'

export interface KarmaResult { awarded?: number; label?: string; bonus?: { points: number; label: string } }

/** Show a small thank-you when points were earned. Does nothing if none were. */
export function showKarma(k?: KarmaResult | null) {
  if (!k?.awarded) return
  toast.success(`+${k.awarded} karma · ${k.label}`, { id: 'karma-' + k.label, duration: 2600 })
  if (k.bonus) setTimeout(() => toast.success(`+${k.bonus!.points} karma · ${k.bonus!.label}`, { duration: 3200 }), 900)
}

export async function claimKarma(action: string, ref = ''): Promise<KarmaResult | null> {
  try {
    const r = await fetch('/api/karma', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ref }) })
    const j = await r.json()
    showKarma(j)
    return j
  } catch { return null }
}
