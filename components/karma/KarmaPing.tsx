'use client'
import { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { claimKarma } from '@/lib/karmaClient'
import { KARMA_ACTIONS } from '@/lib/karma'

/**
 * Claims karma only for a real read: the tab must be in front, the person must be active
 * (scrolling, tapping, typing or moving) and enough active seconds must pass. Time with the tab hidden
 * or the person idle does not count. Renders nothing.
 */
export default function KarmaPing({ action, refKey = '' }: { action: 'panchang_daily' | 'festival_read'; refKey?: string }) {
  const { status } = useSession()
  useEffect(() => {
    if (status !== 'authenticated') return
    const need = KARMA_ACTIONS[action].minSeconds ?? 30
    let active = 0, lastAct = Date.now(), engaged = false, done = false
    const act = (strong: boolean) => () => { lastAct = Date.now(); if (strong) engaged = true }
    const onScroll = act(true), onTouch = act(true), onClick = act(true), onKey = act(true), onMove = act(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('click', onClick)
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousemove', onMove, { passive: true })
    const timer = setInterval(() => {
      if (done || document.visibilityState !== 'visible') return
      if (Date.now() - lastAct > 20000) return           // idle for 20 s: pause the clock
      active++
      if (active >= need && engaged) { done = true; clearInterval(timer); claimKarma(action, refKey, active) }
    }, 1000)
    return () => {
      clearInterval(timer)
      window.removeEventListener('scroll', onScroll); window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('click', onClick); window.removeEventListener('keydown', onKey); window.removeEventListener('mousemove', onMove)
    }
  }, [status, action, refKey])
  return null
}
