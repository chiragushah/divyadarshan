import { getT } from '@/lib/i18n/server'
import CheckoutClient from '@/components/shop/CheckoutClient'

export const dynamic = 'force-dynamic'
export function generateMetadata() { return { title: getT()('Your basket') } }
export default function CartPage() { return <CheckoutClient /> }
