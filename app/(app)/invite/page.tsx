import InviteClient from '@/components/membership/InviteClient'
import { getT } from '@/lib/i18n/server'
export function generateMetadata() { const t = getT(); return { title: t('Invite friends') } }
export default function InvitePage() { return <InviteClient /> }
