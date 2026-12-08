'use client'
import { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { claimKarma } from '@/lib/karmaClient'

/** Claims karma for simply visiting a page (panchang once a day, a festival guide once). Renders nothing. */
export default function KarmaPing({ action, refKey = '', delayMs = 8000 }: { action: 'panchang_daily' | 'festival_read'; refKey?: string; delayMs?: number }) {
  const { status } = useSession()
  useEffect(() => {
    if (status !== 'authenticated') return
    // Only count a real visit: wait a few seconds so a quick bounce does not count.
    const t = setTimeout(() => { claimKarma(action, refKey) }, delayMs)
    return () => clearTimeout(t)
  }, [status, action, refKey, delayMs])
  return null
}
