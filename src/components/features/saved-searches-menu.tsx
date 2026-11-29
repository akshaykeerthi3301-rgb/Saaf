'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Popover } from '@base-ui/react/popover'
import { Check, ChevronDown, Layers, Loader2, X } from 'lucide-react'
import { removeSearch, saveSearch, switchSearch } from '@/app/actions/saved-searches'
import { isActive, MAX_SEARCHES, type SavedSearch } from '@/lib/saved-searches'

/** How long a deleted search can be brought back before the delete is sent — the tracker's figure. */
export const UNDO_MS = 6000

/**
 * "Searches ▾" — named sets of roles, in the feed's filter row at every width (TASK-330). It used to
 * live in the right rail, which is hidden below 1280 px and swapped for the AI tools whenever a job
 * is open, so most people could not reach it.
 *
 * Picking one rewrites the profile's roles and re-scores the list (a few seconds), so it says so
 * while it works. Saving keeps whatever the profile searches for right now.
 *
 * The panel is a Base UI Popover, not hand-rolled: it brings the dialog role, focus moving in,
 * Escape, outside-press and focus returning to the pill. `align="start"` + `collisionPadding={8}`
 * keep it on screen — the contract TASK-321 measured (left edge of the button, 8 px from the right
 * edge of the screen); the browser measurement for this version is recorded on TASK-330.
 *
 * Delete is delayed, as the application tracker does it (application-board.tsx): the row hides at
 * once, the delete is sent after UNDO_MS unless Undo is pressed, and closing the panel or leaving
 * the page sends it straight away. One live region is always mounted, so screen readers hear each
 * change, and focus moves to Undo so a keyboard user reaches it inside the window.
 */
export function SavedSearchesMenu({
  searches, current, stored,
}: { searches: SavedSearch[]; current: Pick<SavedSearch, 'roles' | 'keywords'>; stored: boolean }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [naming, setNaming] = useState(false)
  const [name, setName] = useState('')
  const [note, setNote] = useState<string>()
  const [busy, setBusy] = useState<string>()
  const [pending, start] = useTransition()
  const [deleting, setDeleting] = useState<string | null>(null)
  const queued = useRef<{ name: string; timer: ReturnType<typeof setTimeout> } | null>(null)
  const undoButton = useRef<HTMLButtonElement>(null)

  const activeName = searches.find((s) => isActive(s, current))?.name
  const shown = searches.filter((s) => s.name !== deleting)

  const run = (label: string, work: () => Promise<{ ok: boolean; error?: string }>, after?: () => void) => {
    setNote(undefined); setBusy(label)
    start(async () => {
      const r = await work().catch(() => ({ ok: false as const, error: 'Check your connection.' }))
      setBusy(undefined)
      if (!r.ok) { setNote(r.error); return }
      after?.()
      router.refresh()
    })
  }

  /** Send the queued delete now. A failure brings the row back and says so. */
  const flush = () => {
    const q = queued.current
    if (!q) return
    clearTimeout(q.timer)
    queued.current = null
    setDeleting(null)
    void removeSearch({ name: q.name })
      .catch(() => ({ ok: false as const, error: 'Check your connection.' }))
      .then((r) => { if (r.ok) router.refresh(); else setNote(r.error) })
  }

  const remove = (target: string) => {
    flush()
    setNote(undefined)
    queued.current = { name: target, timer: setTimeout(flush, UNDO_MS) }
    setDeleting(target)
  }

  const undo = () => {
    const q = queued.current
    if (!q) return
    clearTimeout(q.timer)
    queued.current = null
    setDeleting(null)
  }

  // Focus Undo the moment it appears; the row that had focus is gone.
  useEffect(() => { if (deleting) undoButton.current?.focus() }, [deleting])
  // Leaving the page sends a queued delete rather than dropping it.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => () => flush(), [])

  const onOpenChange = (next: boolean) => {
    if (!next) { flush(); setNaming(false) }
    setOpen(next)
  }

  const status = deleting ? null : busy && !busy.startsWith('del-') && busy !== '__save' ? 'Re-scoring your list for this search…' : note

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Trigger
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
          activeName ? 'border-accent/50 bg-accent/10 text-primary' : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-primary'
        }`}
      >
        <Layers className="size-3.5" aria-hidden="true" />
        {activeName ?? 'Searches'}
        <ChevronDown className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="start" sideOffset={6} collisionPadding={8} className="z-50">
          <Popover.Popup className="w-72 max-w-[calc(100vw-1rem)] rounded-xl border border-border bg-popover p-2 shadow-lg outline-none">
            <Popover.Title className="px-2 pb-1 pt-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Your saved searches</Popover.Title>
            {!stored ? (
              <p className="p-2 text-xs leading-5 text-muted-foreground">Saved searches need a database update (0037) that has not been applied yet.</p>
            ) : (
              <>
                {shown.length === 0 ? <p className="px-2 pb-2 text-xs leading-5 text-muted-foreground">Save the roles you are searching for now, then keep a second set to switch to.</p> : null}
                <ul>
                  {shown.map((s) => (
                    <li key={s.name} className="flex items-center gap-1">
                      <button
                        type="button" disabled={pending}
                        onClick={() => run(s.name, () => switchSearch({ name: s.name }), () => setOpen(false))}
                        className="flex min-w-0 flex-1 items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-secondary disabled:opacity-60"
                      >
                        {busy === s.name ? <Loader2 className="mt-0.5 size-3.5 shrink-0 animate-spin" /> : <Check className={`mt-0.5 size-3.5 shrink-0 ${s.name === activeName ? 'text-accent' : 'opacity-0'}`} />}
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-primary">{s.name}</span>
                          <span className="block truncate text-muted-foreground">{s.roles.join(' · ')}</span>
                        </span>
                      </button>
                      <button
                        type="button" aria-label={`Delete saved search ${s.name}`} disabled={pending}
                        onClick={() => remove(s.name)}
                        className="rounded-full p-1.5 text-muted-foreground hover:text-primary"
                      ><X className="size-3" /></button>
                    </li>
                  ))}
                </ul>
                <div className="mt-1 border-t border-border pt-2">
                  {naming ? (
                    <form
                      className="flex items-center gap-1.5 px-1"
                      onSubmit={(e) => { e.preventDefault(); run('__save', () => saveSearch({ name }), () => { setNaming(false); setName('') }) }}
                    >
                      <input
                        autoFocus value={name} onChange={(e) => setName(e.target.value)} maxLength={40} aria-label="Name this search"
                        placeholder="Name it, e.g. “Product roles”"
                        className="min-w-0 flex-1 rounded-full border border-input bg-background px-3 py-1.5 text-xs text-primary outline-none focus:border-accent"
                      />
                      <button type="submit" disabled={pending || !name.trim()} className="bg-brand text-brand-foreground rounded-full px-3 py-1.5 text-xs font-semibold disabled:opacity-50">Save</button>
                    </form>
                  ) : (
                    <button
                      type="button" disabled={shown.length >= MAX_SEARCHES} onClick={() => setNaming(true)}
                      className="w-full rounded-lg px-2 py-1.5 text-left text-xs font-semibold text-accent hover:bg-secondary disabled:text-muted-foreground"
                    >
                      {shown.length >= MAX_SEARCHES ? `You have ${MAX_SEARCHES} — delete one to add another` : `Save current search (${current.roles.slice(0, 2).join(', ')}${current.roles.length > 2 ? '…' : ''})`}
                    </button>
                  )}
                </div>
              </>
            )}
            {/* Always mounted: a live region that appears with its text already inside is often not read out. */}
            <div role="status" aria-live="polite" className="px-2 pt-2 text-[11px] leading-4 text-muted-foreground empty:hidden">
              {deleting ? (
                <span className="flex items-center justify-between gap-2">
                  <span>Deleted <span className="font-semibold text-primary">{deleting}</span>.</span>
                  <button ref={undoButton} type="button" onClick={undo} className="rounded-lg px-2 py-1 font-semibold text-primary underline underline-offset-4 hover:text-accent">Undo</button>
                </span>
              ) : status ?? null}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
