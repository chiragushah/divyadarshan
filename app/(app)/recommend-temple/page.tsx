import type { Metadata } from 'next'
import RecommendTemplePage from './RecommendTemplePage'
import { getT } from '@/lib/i18n/server'

export function generateMetadata(): Metadata {
  const t = getT()
  return {
    title: t('Recommend a Temple — DivyaDarshanam'),
    description: t('Know a sacred temple not in our directory? Recommend it and help pilgrims discover it.'),
  }
}

export default function Page() {
  return <RecommendTemplePage />
}
