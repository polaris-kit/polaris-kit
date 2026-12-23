import {
  spacing,
  radius,
  shadow,
  blur,
  opacity,
  motion,
  duration,
  easing,
  zIndex,
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing
} from '@polaris-kit/tokens'

import type { Accent, Style, Theme, ThemeMode } from '../types'
import type { TokenPrimitive, TokenTree } from '../types/token'

import { flattenTokens } from './flattenTokens'
import { normalizeKeys } from './utils/normalizeKeys'

/**
 * CSS custom properties keyed by their full name, e.g. `--space-4`.
 */
export type CssVariables = Record<string, string>

const foundationGroups: ReadonlyArray<readonly [string, TokenTree]> = [
  ['space', spacing],
  ['radius', radius],
  ['shadow', shadow],
  ['blur', blur],
  ['opacity', opacity],
  ['motion', motion],
  ['duration', duration],
  ['easing', easing],
  ['font-family', fontFamily],
  ['font-size', fontSize],
  ['font-weight', fontWeight],
  ['line-height', lineHeight],
  ['letter-spacing', letterSpacing],
  ['z-index', zIndex]
]

function withPrefix(tokens: Record<string, TokenPrimitive>, prefix: string): CssVariables {
  const variables: CssVariables = {}

  for (const [key, value] of Object.entries(tokens)) {
    variables[`--${prefix}-${key}`] = String(value)
  }

  return variables
}

/** `--space-*`, `--radius-*` and the other foundation tokens. */
export function foundationVariables(): CssVariables {
  const variables: CssVariables = {}

  for (const [prefix, tokens] of foundationGroups) {
    Object.assign(variables, withPrefix(flattenTokens(tokens), prefix))
  }

  return variables
}

/** `--color-*` from a theme. */
export function themeVariables(theme: Theme): CssVariables {
  return withPrefix(normalizeKeys(flattenTokens(theme.colors)), 'color')
}

/** `--color-primary*` from an accent in one mode, or `undefined` if it has no such mode. */
export function accentVariables(accent: Accent, mode: ThemeMode): CssVariables | undefined {
  const colors = accent?.modes?.[mode]

  return colors ? withPrefix(normalizeKeys({ ...colors }), 'color') : undefined
}

/** `--style-*` from a style. */
export function styleVariables(style: Style): CssVariables {
  return withPrefix(normalizeKeys({ ...style.tokens }), 'style')
}

/** Writes variables inline on an element. */
export function setVariables(variables: CssVariables, root: HTMLElement) {
  for (const [name, value] of Object.entries(variables)) {
    root.style.setProperty(name, value)
  }
}
