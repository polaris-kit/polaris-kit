import type { Style } from '../types'

import { normalizeKeys } from '../internal/utils/normalizeKeys'
import { applyVariables } from '../internal/applyVariables'

/**
 * Applies a style as `--style-*` CSS variables and sets `data-style`.
 *
 * Works on any element, so a subtree can use a different style than the
 * page (e.g. a brutal section inside a standard page).
 */
export function applyStyle(style: Style, root: HTMLElement = document.documentElement) {
  if (!style || !style.tokens) {
    throw new Error('[Polaris] Invalid style provided to applyStyle')
  }

  applyVariables(normalizeKeys(style.tokens), {
    prefix: 'style',
    root
  })

  root.dataset.style = style.name
}
