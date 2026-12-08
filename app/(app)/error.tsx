'use client'
import { useEffect } from 'react'
import { useT } from '@/lib/i18n/client'

// Friendly fallback instead of a blank "Application error" page.
// Most often seen when a tab was left open across a new release — a reload fixes it.
export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT()
  useEffect(() => { console.error('[DivyaDarshanam] page error:', error) }, [error])
  return (
    <div style={{ maxWidth: 520, margin: '15vh auto', padding: 24, textAlign: 'center' }}>
      <h1 className="font-serif" style={{ fontSize: 26, color: 'var(--crimson)', marginBottom: 8 }}>{t('Something went wrong on this page')}</h1>
      <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 18 }}>
        {t('We may have just released an update. Reload to get the latest version — your account and saved data are safe.')}
      </p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 18 }}>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>{t('Reload page')}</button>
        <button className="btn btn-secondary" onClick={() => reset()}>{t('Try again')}</button>
        <a className="btn btn-ghost" href="/explore">{t('Back to Explore')}</a>
      </div>
      <p style={{ color: 'var(--muted2)', fontSize: 11, wordBreak: 'break-word' }}>
        {t('Details:')} {error?.message || t('unknown')}{error?.digest ? ` · ${t('ref')} ${error.digest}` : ''}
      </p>
    </div>
  )
}
