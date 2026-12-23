import type { Accent, ThemeMode } from '../types'

import { accentVariables, setVariables } from '../internal/variables'

/**
 * Overrides the `--color-primary*` family with an accent.
 *
 * Call it after `applyTheme`, with the same mode: `applyTheme` writes the
 * theme's own primary and would otherwise replace the accent.
 */
export function applyAccent(
  accent: Accent,
  mode: ThemeMode,
  root: HTMLElement = document.documentElement
) {
  const variables = accentVariables(accent, mode)

  if (!variables) {
    throw new Error('[Polaris] Invalid accent or mode provided to applyAccent')
  }

  setVariables(variables, root)

  root.dataset.accent = accent.name
}
