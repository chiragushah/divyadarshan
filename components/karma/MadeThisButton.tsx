'use client'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { CheckCircle2, ChefHat } from 'lucide-react'
import { claimKarma } from '@/lib/karmaClient'
import { useT } from '@/lib/i18n/client'

export default function MadeThisButton({ dish, variant, accent = '#8B1A1A' }: { dish: string; variant: string; accent?: string }) {
  const t = useT()
  const { status } = useSession()
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  if (status !== 'authenticated') return null
  const click = async () => {
    if (busy || done) return
    setBusy(true)
    await claimKarma('recipe_cooked', `${dish}/${variant}`)
    setBusy(false); setDone(true)
  }
  return (
    <button onClick={click} disabled={busy || done} aria-pressed={done}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 16px', borderRadius: 100, fontSize: 13.5, fontWeight: 700, cursor: done ? 'default' : 'pointer', border: `1.5px solid ${accent}`, background: done ? accent : 'white', color: done ? 'white' : accent }}>
      {done ? <CheckCircle2 size={16} /> : <ChefHat size={16} />} {done ? t('Marked as made') : t('I made this')}
    </button>
  )
}
