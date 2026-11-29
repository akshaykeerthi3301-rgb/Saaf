import { describe, it, expect } from 'vitest'
import { wordClause } from '../public-search'

/** The title half of wordClause, as Postgres would run it (imatch = case-insensitive ~*; [[:alnum:]] ≈ \p{L}\p{N}). */
const titleMatches = (token: string, title: string) => {
  const pat = /title\.imatch\."(.*)",company_name/.exec(wordClause(token))![1].replace(/\[\^\[:alnum:\]\]/g, '[^\\p{L}\\p{N}]')
  return new RegExp(pat, 'iu').test(title)
}

describe('wordClause (TASK-328: "product" must not find "Production")', () => {
  it('matches whole words and plurals in the title', () => {
    expect(titleMatches('product', 'Senior Product Analyst')).toBe(true)
    expect(titleMatches('analyst', 'Data Analysts')).toBe(true)
    expect(titleMatches('product', 'Product')).toBe(true)
  })
  it('does not match a longer word that starts the same', () => {
    expect(titleMatches('product', 'Lidar Production Analyst')).toBe(false)
    expect(titleMatches('product', 'Productivity Lead')).toBe(false)
  })
  it('handles tokens ending in + and #', () => {
    expect(titleMatches('c++', 'C++ Developer')).toBe(true)
    expect(titleMatches('c++', 'Cloud Engineer')).toBe(false)
    expect(titleMatches('c#', 'Senior C# Engineer')).toBe(true)
  })
  it('keeps the employer match as a substring and quotes the regex for PostgREST', () => {
    expect(wordClause('acme')).toBe('title.imatch."(^|[^[:alnum:]])acmes?([^[:alnum:]]|$)",company_name.ilike.%acme%')
  })
})
