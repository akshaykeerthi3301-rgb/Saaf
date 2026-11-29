import { describe, expect, it, vi, beforeEach } from 'vitest'

const insert = vi.fn()
let broken = false
vi.mock('@/lib/supabase/service', () => ({
  createServiceClient: () => {
    if (broken) throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY')
    return { from: (t: string) => ({ insert: (row: unknown) => insert(t, row) }) }
  },
}))
const { recordShadowRead } = await import('../resume-shadow')

const rec = {
  parser: 'v1', ms: 12.6, source: 'pdf_text' as const, ocr: false, columns: 1, basis: 'dates' as const, roles: 2, internships: 0,
  flags: [], verdict: { title: 'same', employer: 'differ', years: 'same', city: 'only_new' } as const,
}

describe('recordShadowRead (TASK-329)', () => {
  beforeEach(() => { insert.mockReset(); broken = false })

  it('writes one row of verdicts and counts to resume_engine_shadow', async () => {
    insert.mockResolvedValue({ error: null })
    expect(await recordShadowRead(rec)).toBe(true)
    expect(insert).toHaveBeenCalledWith('resume_engine_shadow', {
      parser: 'v1', ms: 13, source: 'pdf_text', ocr: false, columns: 1, basis: 'dates', roles: 2, internships: 0, flags: [],
      title: 'same', employer: 'differ', years: 'same', city: 'only_new',
    })
  })

  it('never throws: a missing table or a client that cannot be made just returns false', async () => {
    insert.mockResolvedValue({ error: { message: 'relation "resume_engine_shadow" does not exist' } })
    expect(await recordShadowRead(rec)).toBe(false)
    broken = true
    expect(await recordShadowRead(rec)).toBe(false)
  })
})
