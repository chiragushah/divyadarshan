'use client'
import { useEffect, useState } from 'react'

export type MembershipStatus = { signedIn: boolean; active: boolean; expires_at?: string; since?: string; gating: boolean; mode: 'razorpay' | 'demo' | 'off'; balance: number; ai: { used: number; limit: number } }
let cache: Promise<MembershipStatus | null> | null = null

/** Membership status for the signed-in pilgrim (one request per page load). `perk` = member benefits are open to them now. */
export function useMembership() {
  const [s, setS] = useState<MembershipStatus | null>(null)
  useEffect(() => {
    cache = cache || fetch('/api/membership').then(r => r.ok ? r.json() : null).catch(() => null)
    cache.then(setS)
  }, [])
  return { status: s, perk: !s || !s.gating || s.active }
}
export function refreshMembership() { cache = null }
