import { AppShell } from '@/components/features/app-shell'

/**
 * The instant placeholder for a signed-in page while its server read runs (TASK-340). Before this, only /today had
 * one, so a click on Résumé, Tracker or Profile showed nothing until the server answered: "it feels like a very old
 * site" (founder, 2026-11-30). The shell and title appear at once; neutral blocks hold the space. Usually never seen:
 * nav links prefetch, so the real page is already there.
 */
export function PageLoading({ title }: { title: string }) {
  return (
    <AppShell title={title} initials="">
      <div className="mx-auto max-w-[1500px] p-5 sm:p-8" role="status" aria-live="polite">
        <span className="sr-only">Loading…</span>
        <div aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
          <div className="h-9 w-64 rounded-xl bg-secondary" />
          <div className="mt-3 h-4 w-96 max-w-full rounded-lg bg-secondary" />
          <div className="mt-8 grid gap-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                <div className="h-6 w-1/2 rounded-lg bg-secondary" />
                <div className="mt-3 h-4 w-3/4 rounded-lg bg-secondary" />
                <div className="mt-2 h-4 w-2/3 rounded-lg bg-secondary" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
