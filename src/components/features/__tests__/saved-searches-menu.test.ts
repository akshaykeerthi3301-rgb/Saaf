// @vitest-environment happy-dom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, createElement, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'

/**
 * The saved-searches panel (TASK-330). Two contracts live here:
 *
 * 1. It stays on screen. TASK-321 hand-measured a left-anchored menu with an 8 px right margin; the
 *    hand-written positioning is gone, replaced by Base UI's Popover. happy-dom has no layout, so this
 *    file can only prove the positioner is asked for that contract (`align="start"`,
 *    `collisionPadding={8}`). The real edges were measured in a browser at five widths — docs/ROADMAP.md
 *    TASK-330.
 * 2. Delete is delayed with Undo, the way the application tracker does it: hidden at once, sent after
 *    UNDO_MS unless undone, sent straight away when the panel closes.
 *
 * The Popover is replaced by plain elements that keep the props, so the panel renders inline.
 */
const positioner = vi.fn()
vi.mock('@base-ui/react/popover', () => {
  const pass = (tag: string) => {
    const Pass = ({ children, className }: { children?: ReactNode; className?: string }) => createElement(tag, { className }, children)
    return Pass
  }
  let setOpen: ((v: boolean) => void) | undefined
  return {
    Popover: {
      Root: ({ children, open, onOpenChange }: { children: ReactNode; open: boolean; onOpenChange: (v: boolean) => void }) => {
        setOpen = onOpenChange
        return createElement('div', { 'data-open': String(open) }, children)
      },
      Trigger: ({ children, className }: { children: ReactNode; className?: string }) =>
        createElement('button', { type: 'button', className, 'data-trigger': '', onClick: () => setOpen?.(true) }, children),
      Portal: pass('div'),
      Positioner: (p: { children: ReactNode; align?: string; collisionPadding?: number }) => { positioner(p); return createElement('div', null, p.children) },
      Popup: ({ children, className }: { children: ReactNode; className?: string }) => createElement('div', { className, role: 'dialog' }, children),
      Title: pass('h2'),
    },
    close: () => setOpen?.(false),
  }
})
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: vi.fn() }) }))
const removeSearch = vi.fn(async () => ({ ok: true as const }))
vi.mock('@/app/actions/saved-searches', () => ({ removeSearch: (...a: unknown[]) => removeSearch(...(a as [])), saveSearch: vi.fn(), switchSearch: vi.fn() }))

const { SavedSearchesMenu, UNDO_MS } = await import('../saved-searches-menu')
const { close } = (await import('@base-ui/react/popover')) as unknown as { close: () => void }

let host: HTMLDivElement
let root: Root
const searches = [
  { name: 'Product roles', roles: ['Product Manager'], keywords: [] },
  { name: 'Analyst', roles: ['Business Analyst'], keywords: [] },
]
const props = { searches, current: { roles: ['Product Manager'], keywords: [] }, stored: true }
const render = async () => { await act(async () => { root.render(createElement(SavedSearchesMenu, props)) }) }
const names = () => [...host.querySelectorAll('li .font-semibold')].map((e) => e.textContent)
const del = async (name: string) => {
  await act(async () => { host.querySelector<HTMLButtonElement>(`[aria-label="Delete saved search ${name}"]`)!.click() })
}
const status = () => host.querySelector('[role=status]')!

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers()
  removeSearch.mockClear(); positioner.mockClear()
  document.body.innerHTML = ''
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host)
})
afterEach(async () => { await act(async () => { root.unmount() }); host.remove(); vi.useRealTimers() })

describe('SavedSearchesMenu', () => {
  it('asks the positioner to open from the left and keep 8 px off the screen edge', async () => {
    await render()
    expect(positioner).toHaveBeenCalledWith(expect.objectContaining({ align: 'start', collisionPadding: 8 }))
  })

  it('hides a deleted search at once, offers Undo, and moves focus to it', async () => {
    await render()
    await del('Analyst')
    expect(names()).toEqual(['Product roles'])
    expect(status().textContent).toContain('Deleted Analyst')
    expect(document.activeElement?.textContent).toBe('Undo')
    expect(removeSearch).not.toHaveBeenCalled()
  })

  it('Undo brings the row back in place and sends nothing', async () => {
    await render()
    await del('Product roles')
    await act(async () => { (document.activeElement as HTMLButtonElement).click() })
    expect(names()).toEqual(['Product roles', 'Analyst'])
    await act(async () => { vi.advanceTimersByTime(UNDO_MS + 100) })
    expect(removeSearch).not.toHaveBeenCalled()
  })

  it('sends the delete once when the Undo window ends', async () => {
    await render()
    await del('Analyst')
    await act(async () => { vi.advanceTimersByTime(UNDO_MS) })
    expect(removeSearch).toHaveBeenCalledTimes(1)
    expect(removeSearch).toHaveBeenCalledWith({ name: 'Analyst' })
  })

  it('closing the panel sends the delete straight away', async () => {
    await render()
    await del('Analyst')
    await act(async () => { close() })
    expect(removeSearch).toHaveBeenCalledWith({ name: 'Analyst' })
    await act(async () => { vi.advanceTimersByTime(UNDO_MS) })
    expect(removeSearch).toHaveBeenCalledTimes(1)
  })

  it('a failed delete brings the row back and says why', async () => {
    removeSearch.mockResolvedValueOnce({ ok: false, error: 'That did not save. Try again in a moment.' } as never)
    await render()
    await del('Analyst')
    await act(async () => { vi.advanceTimersByTime(UNDO_MS) })
    expect(names()).toEqual(['Product roles', 'Analyst'])
    expect(status().textContent).toContain('That did not save')
  })

  it('keeps one live region mounted before anything happens', async () => {
    await render()
    expect(host.querySelectorAll('[role=status]')).toHaveLength(1)
    expect(status().getAttribute('aria-live')).toBe('polite')
  })
})
