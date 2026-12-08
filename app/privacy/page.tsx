import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import { PRIVACY } from '@/lib/legal'
import { getLang, getT } from '@/lib/i18n/server'

export function generateMetadata(): Metadata { const l = getLang(); return { title: `${PRIVACY[l].title} | DivyaDarshanam`, description: PRIVACY[l].intro.slice(0, 160) } }

export default function PrivacyPage() {
  const t = getT()
  return <LegalPage doc={PRIVACY} other={{ href: '/terms', label: t('Terms of Use') }} />
}
