'use client'
import { useEffect, useState } from 'react'
import { SITE_STATS } from '@/lib/siteStats'

let cached: number | null = null

// Live temple count for client components. Starts with the fixed number, then updates.
export function useTempleCount(): number {
  const [n, setN] = useState<number>(cached ?? SITE_STATS.temples)
  useEffect(() => {
    if (cached !== null) return
    fetch('/api/stats').then(r => r.json()).then(d => { if (d?.temples) { cached = d.temples; setN(d.temples) } }).catch(() => {})
  }, [])
  return n
}
