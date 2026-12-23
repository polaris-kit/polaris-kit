import { act, render, renderHook } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ColorModeScript } from './color-mode-script'
import { useColorMode } from './use-color-mode'

const html = document.documentElement

/** A `matchMedia` whose `prefers-color-scheme: dark` answer the test controls. */
function mockSystemScheme(initial: 'light' | 'dark') {
  let dark = initial === 'dark'
  const listeners = new Set<() => void>()

  window.matchMedia = ((query: string) => ({
    get matches() {
      return query === '(prefers-color-scheme: dark)' && dark
    },
    media: query,
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener)
  })) as unknown as typeof window.matchMedia

  return {
    change(scheme: 'light' | 'dark') {
      dark = scheme === 'dark'
      for (const listener of listeners) listener()
    }
  }
}

/** Runs the inline script that `ColorModeScript` renders, as the browser would. */
function runScript(element: React.ReactElement) {
  const { container, unmount } = render(element)
  const code = container.querySelector('script')?.textContent ?? ''
  unmount()
  new Function(code)()
}

/** Shows what `useColorMode` returns, for server rendering. */
function Probe() {
  const { mode, resolvedMode } = useColorMode({ defaultMode: 'dark' })
  return <span>{`${mode}:${resolvedMode ?? 'unknown'}`}</span>
}

beforeEach(() => {
  localStorage.clear()
  html.removeAttribute('data-color-mode')
  html.style.colorScheme = ''
  mockSystemScheme('light')
})

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

function throwBlocked(): never {
  throw new DOMException('The operation is insecure.', 'SecurityError')
}

/** Makes `localStorage` throw, as it does when site data is blocked. */
function blockStorage() {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(throwBlocked)
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(throwBlocked)
}

describe('ColorModeScript', () => {
  it('follows the system when nothing is stored', () => {
    mockSystemScheme('dark')
    runScript(<ColorModeScript />)

    expect(html.dataset.colorMode).toBe('dark')
    expect(html.style.colorScheme).toBe('dark')
  })

  it('uses the stored mode over the system', () => {
    mockSystemScheme('dark')
    localStorage.setItem('polaris-color-mode', 'light')
    runScript(<ColorModeScript />)

    expect(html.dataset.colorMode).toBe('light')
  })

  it('falls back to the default mode when the stored value is unknown', () => {
    localStorage.setItem('polaris-color-mode', 'sepia')
    runScript(<ColorModeScript defaultMode="dark" />)

    expect(html.dataset.colorMode).toBe('dark')
  })

  it('reads the storage key it is given', () => {
    localStorage.setItem('my-app-mode', 'dark')
    runScript(<ColorModeScript storageKey="my-app-mode" />)

    expect(html.dataset.colorMode).toBe('dark')
  })

  it('follows the system as it changes while the mode is system', () => {
    const system = mockSystemScheme('light')
    runScript(<ColorModeScript />)

    system.change('dark')

    expect(html.dataset.colorMode).toBe('dark')
  })

  it('keeps a chosen mode when the system changes', () => {
    const system = mockSystemScheme('light')
    localStorage.setItem('polaris-color-mode', 'light')
    runScript(<ColorModeScript />)

    system.change('dark')

    expect(html.dataset.colorMode).toBe('light')
  })

  it('uses the default mode when storage is blocked', () => {
    blockStorage()
    runScript(<ColorModeScript defaultMode="dark" />)

    expect(html.dataset.colorMode).toBe('dark')
  })

  it('cannot be closed early by the storage key', () => {
    const markup = renderToString(<ColorModeScript storageKey="</script><script>alert(1)" />)

    expect(markup.match(/<\/script>/gu)).toHaveLength(1)
  })

  it('passes the nonce to the script tag', () => {
    const { container } = render(<ColorModeScript nonce="abc123" />)

    expect(container.querySelector('script')).toHaveAttribute('nonce', 'abc123')
  })

  it('rejects an unknown default mode', () => {
    expect(() => renderToString(<ColorModeScript defaultMode={'sepia' as never} />)).toThrow(
      'Invalid defaultMode'
    )
  })
})

describe('useColorMode', () => {
  it('starts from the stored mode', () => {
    localStorage.setItem('polaris-color-mode', 'dark')
    const { result } = renderHook(() => useColorMode())

    expect(result.current.mode).toBe('dark')
    expect(result.current.resolvedMode).toBe('dark')
  })

  it('shows the stored mode when it mounts, without the script', () => {
    mockSystemScheme('dark')
    localStorage.setItem('polaris-color-mode', 'light')
    renderHook(() => useColorMode())

    expect(html.dataset.colorMode).toBe('light')
    expect(html.style.colorScheme).toBe('light')
  })

  it('switches the page when storage is blocked', () => {
    blockStorage()
    const { result } = renderHook(() => useColorMode())

    act(() => result.current.setMode('dark'))

    expect(result.current.mode).toBe('dark')
    expect(html.dataset.colorMode).toBe('dark')
  })

  it('keeps the mode set with another storage key', () => {
    localStorage.setItem('polaris-color-mode', 'light')
    const other = renderHook(() => useColorMode({ storageKey: 'my-app-mode' }))
    renderHook(() => useColorMode())

    act(() => other.result.current.setMode('dark'))

    expect(html.dataset.colorMode).toBe('dark')
  })

  it('setMode stores the mode and switches the page', () => {
    const { result } = renderHook(() => useColorMode())

    act(() => result.current.setMode('dark'))

    expect(result.current.mode).toBe('dark')
    expect(result.current.resolvedMode).toBe('dark')
    expect(localStorage.getItem('polaris-color-mode')).toBe('dark')
    expect(html.dataset.colorMode).toBe('dark')
    expect(html.style.colorScheme).toBe('dark')
  })

  it('follows the system while the mode is system', () => {
    const system = mockSystemScheme('light')
    const { result } = renderHook(() => useColorMode())

    act(() => result.current.setMode('system'))
    expect(result.current.resolvedMode).toBe('light')

    act(() => system.change('dark'))
    expect(result.current.mode).toBe('system')
    expect(result.current.resolvedMode).toBe('dark')
    expect(html.dataset.colorMode).toBe('dark')
  })

  it('ignores the system while a mode is chosen', () => {
    const system = mockSystemScheme('light')
    const { result } = renderHook(() => useColorMode())

    act(() => result.current.setMode('light'))
    act(() => system.change('dark'))

    expect(result.current.resolvedMode).toBe('light')
    expect(html.dataset.colorMode).toBe('light')
  })

  it('shares the mode between components', () => {
    const first = renderHook(() => useColorMode())
    const second = renderHook(() => useColorMode())

    act(() => first.result.current.setMode('dark'))

    expect(second.result.current.mode).toBe('dark')
  })

  it('has no resolved mode on the server', () => {
    expect(renderToString(<Probe />)).toContain('dark:unknown')
  })
})
