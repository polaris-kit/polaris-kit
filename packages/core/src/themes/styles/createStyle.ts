import type { Style, StyleTokens } from '../types'
import { standardStyle } from './standard'

/**
 * Creates a style by overriding only the tokens that differ from a base
 * style (standard by default). Every token a style leaves out keeps the
 * base value, so components always receive the full set of variables.
 */
export function createStyle(
  name: string,
  overrides: Partial<StyleTokens>,
  base: Style = standardStyle
): Style {
  return {
    name,
    tokens: { ...base.tokens, ...overrides }
  }
}
