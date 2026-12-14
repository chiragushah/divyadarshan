import { getTempleCount } from '@/lib/siteStats.server'
export const dynamic = 'force-dynamic'
import { honestLive } from '@/lib/liveStatus'
import type { Metadata } from 'next'
import connectDB from '@/lib/mongodb/connect'
import { Temple } from '@/models'
import ExploreClient from './ExploreClient'
import { getT, getLang } from '@/lib/i18n/server'
import { templeL } from '@/lib/i18n/content'

export async function generateMetadata(): Promise<Metadata> {
  const t = getT()
  const templeCount = await getTempleCount()
  return {
    title: t('Explore Temples — DivyaDarshanam'),
    description: t('Browse {n}+ sacred temples across India. Filter by deity, state and more.', { n: templeCount }),
  }
}

interface Props {
  searchParams: { q?: string; state?: string; city?: string; deity?: string; category?: string; live?: string; page?: string; tab?: string; religion?: string }
}

export default async function ExplorePage({ searchParams }: Props) {
  await connectDB()

  const page  = parseInt(searchParams.page || '1')
  const limit = 48
  const skip  = (page - 1) * limit

  const filter: Record<string, any> = {}
  if (searchParams.q)     filter.$or = [
    { name:  { $regex: searchParams.q, $options: 'i' } },
    { city:  { $regex: searchParams.q, $options: 'i' } },
    { state: { $regex: searchParams.q, $options: 'i' } },
    { deity: { $regex: searchParams.q, $options: 'i' } },
    { type:  { $regex: searchParams.q, $options: 'i' } },
  ]
  if (searchParams.state)    filter.state      = searchParams.state
  if (searchParams.city)     filter.city       = searchParams.city
  if (searchParams.deity)    filter.deity      = { $regex: searchParams.deity, $options: 'i' }
  if (searchParams.category) filter.categories = searchParams.category
  // Live Darshan filters are switched off (see lib/featureFlags.ts)
  // Religion filter
  if (searchParams.religion) {
    const r = searchParams.religion
    const religionFilters: Record<string, any> = {
      hindu:       { type: { $nin: ['Jain', 'Jain Temple', 'Buddhist', 'Sikh'] } },
      shaiva:      { $or: [{ deity: { $regex: 'Shiva|Shankar|Mahadev|Lingam', $options: 'i' } }, { type: { $in: ['Jyotirlinga', 'Panch Kedar', 'Pancha Bhuta', 'Navagraha'] } }] },
      vaishnava:   { $or: [{ deity: { $regex: 'Vishnu|Krishna|Rama|Balaji|Narayan|Jagannath|Vitthal|Vithoba', $options: 'i' } }, { type: { $in: ['Divya Desam', 'Char Dham'] } }] },
      shakta:      { $or: [{ deity: { $regex: 'Durga|Shakti|Devi|Kali|Parvati|Mata|Bhavani|Kamakshi|Meenakshi|Amba|Chamunda', $options: 'i' } }, { type: 'Shakti Peetha' }] },
      ganapatya:   { deity: { $regex: 'Ganesha|Ganapati|Vinayak', $options: 'i' } },
      saura:       { deity: { $regex: 'Surya|Sun', $options: 'i' } },
      skanda:      { deity: { $regex: 'Murugan|Kartikeya|Skanda|Subramanya', $options: 'i' } },
      nath:        { type: 'Nath Sampradaya' },
      ramakrishna: { type: 'Ramakrishna' },
      iskcon:      { deity: { $regex: 'Krishna|ISKCON', $options: 'i' } },
      smarta:      { type: { $in: ['Mixed', 'Folk Deity'] } },
      jain:        { $or: [{ type: { $in: ['Jain', 'Jain Temple'] } }, { categories: { $regex: 'Jain', $options: 'i' } }] },
      buddhist:    { $or: [{ type: 'Buddhist' }, { categories: { $regex: 'Buddha', $options: 'i' } }] },
      sikh:        { type: 'Sikh' },
      swaminarayan: { $or: [{ deity: { $regex: 'Swaminarayan|Sahajanand', $options: 'i' } }, { type: { $regex: 'Swaminarayan', $options: 'i' } }] },
    }
    if (religionFilters[r]) Object.assign(filter, religionFilters[r])
  }

  const [temples, total] = await Promise.all([
    Temple.find(filter).sort({ is_basic: 1, name: 1 }).skip(skip).limit(limit).lean() as any,
    Temple.countDocuments(filter),
  ])

  const allStates = await Temple.distinct('state')
  // Cities for the City dropdown — scoped to the selected state when one is chosen.
  const cityQuery = searchParams.state ? { state: searchParams.state } : {}
  const allCities = (await Temple.distinct('city', cityQuery) as string[])
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b))
  const lang = getLang()
  // Display fields in the reader's language; English deity/state/categories kept in _en for the seasonal scoring.
  const data = temples.map((t: any) => {
    const en = { ...honestLive(t), id: t._id.toString() }
    return { ...templeL(en, lang), _en: { deity: en.deity, state: en.state, categories: en.categories } }
  })

  return (
    <ExploreClient
      initialTemples={data as any}
      total={total}
      page={page}
      states={allStates.sort()}
      cities={allCities}
      activeFilters={searchParams}
    />
  )
}
