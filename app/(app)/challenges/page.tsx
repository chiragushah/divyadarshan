import ChallengesClient from '@/components/membership/ChallengesClient'
import { getT } from '@/lib/i18n/server'
export function generateMetadata() { const t = getT(); return { title: t('Festival challenges') } }
export default function ChallengesPage() { return <ChallengesClient /> }
