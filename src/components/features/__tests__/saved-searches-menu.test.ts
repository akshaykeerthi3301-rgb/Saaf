// @vitest-environment happy-dom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'

/**
 * Where the "Searches ▾" menu opens. It was pinned to the button's right edge, so on /today —
 * where the 119 px button can sit at the left of the column (the controls row wraps, or it is a
 * phone) — the 288 px menu hung ~170 px off the left of the screen, under the sidebar (2026-10-08).
 * happy-dom has no layout, so the geometry is stubbed here; the real numbers were measured in the
 * browser at 1460, 1024 and 375 px (docs/ROADMAP.md).
 */
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: vi.fn() }) }))
vi.mock('@/app/actions/saved-searches', () => ({ removeSearch: vi.fn(), saveSearch: vi.fn(), switchSearch: vi.fn() }))

const { SavedSearchesMenu } = await import('../saved-searches-menu')

let host: HTMLDivElement
let root: Root
const props = { searches: [], current: { roles: ['Customer Success Manager'], keywords: [] }, stored: true }
const open = async () => {
  await act(async () => { root.render(createElement(SavedSearchesMenu, props)) })
  await act(async () => { host.querySelector('button')!.click() })
  return host.querySelector<HTMLElement>('[role=menu]')!
}
/** Pretend the menu's right edge is at `right` in a viewport 400 px wide. */
const stubMenuRight = (right: number) => {
  Object.defineProperty(document.documentElement, 'clientWidth', { value: 400, configurable: true })
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    return { right: this.getAttribute('role') === 'menu' ? right : 0 } as DOMRect
  })
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  document.body.innerHTML = ''
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host)
})
afterEach(async () => { await act(async () => { root.unmount() }); host.remove(); vi.restoreAllMocks() })

describe('SavedSearchesMenu placement', () => {
  it('opens from the button\'s left edge, not its right', async () => {
    stubMenuRight(300)
    const menu = await open()
    expect(menu.classList.contains('left-0')).toBe(true)
    expect(menu.classList.contains('right-0')).toBe(false)
    expect(menu.style.transform).toBe('')
  })

  it('slides left, keeping an 8 px margin, when it would run past the right edge', async () => {
    stubMenuRight(450) // 50 px past a 400 px screen
    const menu = await open()
    expect(menu.style.transform).toBe('translateX(-58px)')
  })
})
