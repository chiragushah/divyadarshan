import { getT, getLang } from '@/lib/i18n/server'
import { FESTIVALS } from '@/lib/data/festivals'
import { nextOccurrence } from '@/lib/festivalDates'
import { festivalL } from '@/lib/i18n/content'
import { CATEGORIES } from '@/lib/shop/config'
import ShopClient from '@/components/shop/ShopClient'

export const dynamic = 'force-dynamic'
export function generateMetadata() {
  const t = getT()
  return { title: t('Pooja Store'), description: t('Puja samagri, diyas, idols and festival kits from trusted sellers. Pay up to 20% with your karma points.') }
}

export default function ShopPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const lang = getLang()
  // The next few festivals, so people can shop for what is coming up.
  const upcoming = FESTIVALS.map(f => ({ f, o: nextOccurrence(f) })).filter(x => x.o && x.o.daysAway >= 0 && x.o.daysAway <= 75)
    .sort((a, b) => a.o!.daysAway - b.o!.daysAway).slice(0, 6)
    .map(({ f, o }) => ({ slug: f.slug, name: festivalL(f, lang).name, emoji: f.emoji, days: o!.daysAway }))
  return <ShopClient categories={[...CATEGORIES]} festivals={upcoming} initial={{ q: searchParams.q || '', category: searchParams.category || '', festival: searchParams.festival || '' }} />
}
