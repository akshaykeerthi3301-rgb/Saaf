/**
 * What the résumé-engine shadow comparisons say so far (table resume_engine_shadow, migration 0056; TASK-329).
 *
 *   npm run report:shadow            # all rows
 *   npm run report:shadow -- 30      # the last 30 days
 *
 * Per field (title, employer, years, city): how often the two readers agreed, disagreed, or only one found an
 * answer. READ IT AS COVERAGE, NOT CORRECTNESS: "only_new" is a gap the engine fills; "differ" says they disagree
 * but not which one is right. Whether to switch the engine on is decided on résumés with known answers.
 * Prints counts only — the table holds no résumé content.
 */
import { createServiceClient } from '../src/lib/supabase/service'

const FIELDS = ['title', 'employer', 'years', 'city'] as const
const VERDICTS = ['same', 'differ', 'only_old', 'only_new', 'neither'] as const
type Row = Record<(typeof FIELDS)[number], (typeof VERDICTS)[number]> & { ocr: boolean; ms: number }

async function main() {
  const days = Number(process.argv[2])
  let q = createServiceClient().from('resume_engine_shadow').select('title, employer, years, city, ocr, ms').order('created_at', { ascending: false }).limit(10_000)
  if (Number.isFinite(days) && days > 0) q = q.gte('created_at', new Date(Date.now() - days * 86_400_000).toISOString())
  const { data, error } = await q
  if (error) {
    console.error(/relation|does not exist|schema cache/i.test(error.message) ? 'Table resume_engine_shadow is missing: apply supabase/migrations/0056_resume_engine_shadow.sql.' : error.message)
    process.exit(1)
  }
  const rows = (data ?? []) as unknown as Row[]
  console.log(`${rows.length} uploads compared${Number.isFinite(days) && days > 0 ? ` in the last ${days} days` : ''}; ${rows.filter((r) => r.ocr).length} read by text recognition.`)
  if (!rows.length) return
  const pct = (n: number) => `${Math.round((n / rows.length) * 100)}%`.padStart(5)
  console.log(`\n${'field'.padEnd(10)}${VERDICTS.map((v) => v.padStart(10)).join('')}`)
  for (const f of FIELDS) console.log(`${f.padEnd(10)}${VERDICTS.map((v) => pct(rows.filter((r) => r[f] === v).length).padStart(10)).join('')}`)
  const ms = rows.map((r) => r.ms).sort((a, b) => a - b)
  console.log(`\nEngine time: median ${ms[Math.floor(ms.length / 2)]} ms, slowest ${ms[ms.length - 1]} ms.`)
}

main().catch((e) => { console.error(e); process.exit(1) })
