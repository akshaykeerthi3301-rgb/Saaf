import { createServiceClient } from '@/lib/supabase/service'
import type { ShadowRecord } from '@/lib/parse/engine-bridge'

/**
 * Keep one résumé-engine shadow comparison (migration 0056, TASK-329). Verdicts and counts only — no résumé
 * content and no user id; see shadowRecord(). Service role, because the table has no policy: a privileged write
 * gets a named function here, never an exported admin client.
 *
 * Never throws and never blocks the upload: a missing table (migration not yet applied), a network error or a bad
 * row is reported as `false` and the candidate's upload carries on.
 */
export async function recordShadowRead(r: ShadowRecord): Promise<boolean> {
  try {
    const { error } = await createServiceClient().from('resume_engine_shadow').insert({
      parser: r.parser,
      ms: Math.max(0, Math.round(r.ms)),
      source: r.source ?? null,
      ocr: r.ocr,
      columns: r.columns ?? null,
      basis: r.basis ?? null,
      roles: r.roles,
      internships: r.internships,
      flags: r.flags,
      ...r.verdict,
    })
    return !error
  } catch {
    return false
  }
}
