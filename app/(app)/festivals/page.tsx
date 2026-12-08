import type { Metadata } from 'next'
import { FESTIVALS } from '@/lib/data/festivals'
import { getT, getLang } from '@/lib/i18n/server'
import { festivalL } from '@/lib/i18n/content'
import FestivalsClient from './FestivalsClient'
import connectDB from '@/lib/mongodb/connect'
import { Temple } from '@/models'

export const dynamic = 'force-dynamic'

export function generateMetadata(): Metadata {
  const t = getT()
  return {
    title: t('Festivals of India — Significance, Rituals & Temples | DivyaDarshanam'),
    description: t('A detailed guide to the festivals of India — their significance, how they are celebrated, the food and prasad, dances, the deity worshipped and the temples to visit for each.'),
  }
}

// Turn a stored temple image into a loadable URL (proxy Wikimedia, pass Blob URLs through).
function resolveImg(url?: string): string {
  if (!url) return ''
  if (url.includes('wikimedia.org') || url.includes('wikipedia.org')) {
    return `/api/image-proxy?url=${encodeURIComponent(url)}`
  }
  return url
}

export default async function FestivalsPage() {
  // Use the real photo of each festival's lead temple (from the temples DB) as its image.
  let imgBySlug: Record<string, string> = {}
  try {
    await connectDB()
    const slugs = [...new Set(
      FESTIVALS.map(f => f.temples.find(t => t.slug)?.slug).filter(Boolean) as string[]
    )]
    const temples = await Temple.find({ slug: { $in: slugs } })
      .select('slug image_url blob_image_url').lean()
    for (const t of temples as any[]) {
      imgBySlug[t.slug] = resolveImg(t.blob_image_url || t.image_url)
    }
  } catch {
    imgBySlug = {}
  }

  const lang = getLang()
  const festivals = FESTIVALS.map(f => {
    const s = f.temples.find(t => t.slug)?.slug
    const fl = festivalL(f, lang)
    // Search matches both the English and the Hindi text; filter codes stay English.
    const searchText = [f, fl].map(x => `${x.name} ${x.alsoKnown || ''} ${x.deity} ${x.significance} ${x.regionText}`).join(' ')
    // Prefer a real festival image when we have one; else fall back to the lead temple's photo.
    return { ...fl, slug: f.slug, deityGroup: f.deityGroup, season: f.season, searchText, heroImage: f.image || (s && imgBySlug[s]) || '' }
  })

  return <FestivalsClient festivals={festivals} />
}
