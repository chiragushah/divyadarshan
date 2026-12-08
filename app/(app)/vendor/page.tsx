import { getT, getLang } from '@/lib/i18n/server'
import { FESTIVALS } from '@/lib/data/festivals'
import { festivalL } from '@/lib/i18n/content'
import VendorPortal from '@/components/shop/VendorPortal'

export const dynamic = 'force-dynamic'
export function generateMetadata() { return { title: getT()('Sell on DivyaDarshanam') } }

export default function VendorPage() {
  const lang = getLang()
  const festivals = FESTIVALS.map(f => ({ slug: f.slug, name: festivalL(f, lang).name })).sort((a, b) => a.name.localeCompare(b.name))
  return <VendorPortal festivals={festivals} />
}
