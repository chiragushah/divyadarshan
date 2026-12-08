import MembershipClient from '@/components/membership/MembershipClient'
import { getT } from '@/lib/i18n/server'

export function generateMetadata() { const t = getT(); return { title: t('Membership'), description: t('DivyaDarshanam membership: ₹499 a year for unlimited AI yatra plans, your personal panchang, reminders for every festival and more.') } }

export default function MembershipPage() {
  return <MembershipClient />
}
