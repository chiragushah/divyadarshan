import type { Metadata } from 'next'
import ManifestLanding from './ManifestLanding'
import { getT } from '@/lib/i18n/server'

export function generateMetadata(): Metadata {
  const t = getT()
  return {
    title: t('Manifest — Sacred Sankalp | DivyaDarshanam'),
    description: t('Write your sacred intention. Dedicated to your deity. Guided by ancient Sankalp tradition. Deity shlokas, Navagraha mantras and a private intention journal.'),
  }
}

export default function Page() {
  return <ManifestLanding />
}
