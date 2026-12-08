import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import { TERMS } from '@/lib/legal'
import { getLang, getT } from '@/lib/i18n/server'

export function generateMetadata(): Metadata { const l = getLang(); return { title: `${TERMS[l].title} | DivyaDarshanam`, description: TERMS[l].intro.slice(0, 160) } }

export default function TermsPage() {
  const t = getT()
  return <LegalPage doc={TERMS} other={{ href: '/privacy', label: t('Privacy Policy') }} />
}
