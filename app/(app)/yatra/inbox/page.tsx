import InboxClient from '@/components/yatra/InboxClient'
import { getT } from '@/lib/i18n/server'

export function generateMetadata() { const t = getT(); return { title: t('Plans shared with me') } }

export default function InboxPage() {
  const t = getT()
  return (
    <div className="page-wrap" style={{ maxWidth: 900, margin: '0 auto', padding: '32px 16px 64px' }}>
      <h1 className="font-serif" style={{ fontSize: 'clamp(28px, 5vw, 38px)', fontWeight: 600, marginBottom: 6 }}>{t('Plans shared with me')}</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, marginBottom: 22 }}>{t('Yatra plans that other pilgrims have sent you. Open one to read the day-by-day plan, then plan your own version.')}</p>
      <InboxClient />
    </div>
  )
}
