import type { Accent, ThemeMode } from '../types'

import { normalizeKeys } from '../internal/utils/normalizeKeys'
import { applyVariables } from '../internal/applyVariables'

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
  const colors = accent?.modes?.[mode]

  if (!colors) {
    throw new Error('[Polaris] Invalid accent or mode provided to applyAccent')
  }

  applyVariables(normalizeKeys(colors), {
    prefix: 'color',
    root
  })

  root.dataset.accent = accent.name
}
