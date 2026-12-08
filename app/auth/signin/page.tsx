import { Suspense } from 'react'
import SignInForm from './SignInForm'
import { getT } from '@/lib/i18n/server'

export default function SignInPage() {
  const t = getT()
  return (
    <>
      <Suspense fallback={
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1A0303, #3D0808)',
        fontFamily: 'sans-serif',
        color: 'rgba(237,224,196,.6)',
        fontSize: '14px',
        letterSpacing: '.05em'
      }}>
        {t('Loading…')}
      </div>
    }>
      <SignInForm />
    </Suspense>
    </>
  )
}
