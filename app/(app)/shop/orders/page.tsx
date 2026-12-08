import { getT } from '@/lib/i18n/server'
import MyOrders from '@/components/shop/MyOrders'

export const dynamic = 'force-dynamic'
export function generateMetadata() { return { title: getT()('My orders') } }
export default function OrdersPage() { return <MyOrders /> }
