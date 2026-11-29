import { describe, expect, it, vi, beforeEach } from 'vitest'

vi.mock('next/cache', () => ({ unstable_cache: <T,>(fn: T) => fn }))
const result = { count: 41_237 as number | null, error: null as null | { message: string } }
const calls: string[] = []
vi.mock('@/lib/supabase/service', () => ({
  createServiceClient: () => ({
    from: (t: string) => {
      calls.push(`from:${t}`)
      const q = {
        select: (_c: string, o: { count: string; head: boolean }) => { calls.push(`select:${o.count}:${o.head}`); return q },
        eq: (c: string, v: unknown) => { calls.push(`eq:${c}:${v}`); return q },
        is: (c: string, v: unknown) => { calls.push(`is:${c}:${v}`); return Promise.resolve(result) },
      }
      return q
    },
  }),
}))
const { countIndexedRoles } = await import('../indexed-count')

describe('countIndexedRoles (feed speed-up, 2026-11-30)', () => {
  beforeEach(() => { calls.length = 0; result.count = 41_237; result.error = null })

  it('counts open roles in India exactly, without fetching rows', async () => {
    expect(await countIndexedRoles()).toBe(41_237)
    expect(calls).toEqual(['from:roles', 'select:exact:true', 'eq:in_india:true', 'is:closed_at:null'])
  })

  it('throws on an error so the cache never keeps a failure as 0', async () => {
    result.error = { message: 'timeout' }
    await expect(countIndexedRoles()).rejects.toBeTruthy()
  })
})
