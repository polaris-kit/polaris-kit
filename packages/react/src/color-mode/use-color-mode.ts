import { useCallback, useSyncExternalStore } from 'react'

import type { ThemeMode } from '@polaris-kit/themes'

import {
  colorModeAttribute,
  defaultColorModeStorageKey,
  isColorMode,
  type ColorMode
} from './color-mode'

export interface UseColorModeOptions {
  /** Mode used until the user picks one. Defaults to `system`; match `ColorModeScript`. */
  defaultMode?: ColorMode
  /** `localStorage` key of the chosen mode. Defaults to `polaris-color-mode`; match `ColorModeScript`. */
  storageKey?: string
}

export interface UseColorModeResult {
  /** The chosen mode, `system` included. */
  mode: ColorMode
  /** The mode the page shows. `undefined` on the server, where the system mode is unknown. */
  resolvedMode: ThemeMode | undefined
  /** Stores a mode and switches the page to it. */
  setMode: (mode: ColorMode) => void
}

const darkQuery = '(prefers-color-scheme: dark)'

/** Every mounted `useColorMode`, so a change in one reaches the others. */
const listeners = new Set<() => void>()

function readMode(storageKey: string, defaultMode: ColorMode): ColorMode {
  try {
    const stored = localStorage.getItem(storageKey)
    return isColorMode(stored) ? stored : defaultMode
  } catch {
    // Storage can be blocked; the default mode applies then.
    return defaultMode
  }
}

function systemMode(): ThemeMode {
  return typeof matchMedia === 'function' && matchMedia(darkQuery).matches ? 'dark' : 'light'
}

function resolve(mode: ColorMode): ThemeMode {
  return mode === 'system' ? systemMode() : mode
}

function showMode(mode: ThemeMode) {
  document.documentElement.setAttribute(colorModeAttribute, mode)
  document.documentElement.style.colorScheme = mode
}

/**
 * Reads and changes the color mode that `ColorModeScript` sets on `<html>`.
 *
 * The chosen mode lives in `localStorage`, so it needs no provider and
 * survives reloads. With `system`, the page follows the operating system as
 * it changes. Use it in a client component, such as a theme toggle.
 */
export function useColorMode({
  defaultMode = 'system',
  storageKey = defaultColorModeStorageKey
}: UseColorModeOptions = {}): UseColorModeResult {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const sync = () => {
        showMode(resolve(readMode(storageKey, defaultMode)))
        onChange()
      }
      const onStorage = (event: StorageEvent) => {
        if (event.key === storageKey) sync()
      }
      const media = typeof matchMedia === 'function' ? matchMedia(darkQuery) : undefined

      listeners.add(sync)
      media?.addEventListener('change', sync)
      window.addEventListener('storage', onStorage)

      return () => {
        listeners.delete(sync)
        media?.removeEventListener('change', sync)
        window.removeEventListener('storage', onStorage)
      }
    },
    [storageKey, defaultMode]
  )

  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      const mode = readMode(storageKey, defaultMode)
      return `${mode}|${resolve(mode)}`
    },
    () => `${defaultMode}|`
  )

  const setMode = useCallback(
    (mode: ColorMode) => {
      if (!isColorMode(mode)) {
        throw new Error(`[Polaris] Invalid mode provided to setMode: ${String(mode)}`)
      }
      localStorage.setItem(storageKey, mode)
      for (const listener of listeners) listener()
    },
    [storageKey]
  )

  const [mode, resolvedMode] = snapshot.split('|') as [ColorMode, ThemeMode | '']

  return { mode, resolvedMode: resolvedMode || undefined, setMode }
}
