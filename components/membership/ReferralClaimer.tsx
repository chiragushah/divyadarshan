'use client'
import { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import toast from 'react-hot-toast'
import { useT } from '@/lib/i18n/client'

/** After sign-in, credits the invite code the visitor arrived with (?ref=CODE, kept in a cookie). */
export default function ReferralClaimer() {
  const { status } = useSession()
  const t = useT()
  useEffect(() => {
    if (status !== 'authenticated' || !document.cookie.includes('dd_ref=')) return
    fetch('/api/referral/claim', { method: 'POST' }).then(r => r.json()).then(j => {
      if (j?.ok && j.welcome) toast.success(t('Welcome! You got {n} karma points for joining by invite.', { n: j.welcome }))
    }).catch(() => {})
  }, [status])
  return null
}
