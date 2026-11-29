import { unstable_cache } from 'next/cache'
import { createServiceClient } from '@/lib/supabase/service'

/**
 * How many open roles in India the index holds — the "out of N jobs" figure on the feed.
 *
 * Cached for 15 minutes, shared by every visitor. Counting it exactly took ~0.5 s on every /today load (measured
 * 2026-11-30: 485–502 ms, the slowest single step of the page) for a number that changes when the daily ingest runs.
 * It is still an exact count, at most 15 minutes old. Service role because the cache is shared across users and
 * cannot carry a session; the figure is the same for everyone and holds nothing about any of them.
 */
export const countIndexedRoles = unstable_cache(
  async (): Promise<number> => {
    const { count, error } = await createServiceClient()
      .from('roles')
      .select('id', { count: 'exact', head: true })
      .eq('in_india', true)
      .is('closed_at', null)
    if (error) throw error // never cache a failure as 0
    return count ?? 0
  },
  ['indexed-roles-count'],
  { revalidate: 900 },
)
