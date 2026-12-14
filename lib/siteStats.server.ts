import { unstable_cache } from 'next/cache'
import connectDB from '@/lib/mongodb/connect'
import { Temple } from '@/models'
import { SITE_STATS } from '@/lib/siteStats'

// Live temple count from the database, cached for 5 minutes and refreshed straight away
// when an admin applies a temple batch (tag 'site-stats'). Falls back to the fixed number.
export const getTempleCount = unstable_cache(
  async (): Promise<number> => {
    try {
      await connectDB()
      const n = await (Temple as any).countDocuments()
      return n > 0 ? n : SITE_STATS.temples
    } catch { return SITE_STATS.temples }
  },
  ['site-stats-temples'],
  { revalidate: 300, tags: ['site-stats'] },
)
