import type { ThemeMode, Theme } from '../types'

import { setVariables, themeVariables } from '../internal/variables'

let currentTheme: ThemeMode | null = null

/**
 * Applies theme tokens (light/dark) as CSS variables.
 *
 * Only color-related tokens should live here.
 */
export function applyTheme(theme: Theme, root = document.documentElement) {
  if (!theme || !theme.colors) {
    throw new Error('[Polaris] Invalid theme provided to applyTheme')
  }

  setVariables(themeVariables(theme), root)
}

/**
 * Optional helper if you want runtime switching later.
 */
export function getCurrentTheme() {
  return currentTheme
}
