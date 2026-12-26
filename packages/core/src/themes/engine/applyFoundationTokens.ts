import { foundationVariables, setVariables } from '../internal/variables'

/**
 * Applies all foundation design tokens as CSS variables.
 *
 * These tokens are global primitives and do not change
 * between themes (light/dark).
 */
export function applyFoundationTokens(root: HTMLElement = document.documentElement) {
  setVariables(foundationVariables(), root)
}
