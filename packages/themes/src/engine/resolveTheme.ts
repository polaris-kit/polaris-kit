import type { Style, StyleTokens, ThemeMode } from '../types'

import {
  toColor,
  toFontFamily,
  toHatch,
  toLength,
  toOptionalColor,
  toShadows,
  toShare,
  toSides,
  toTextTransform,
  toTracking,
  toTransform,
  toWeight
} from '../internal/cssValues'
import {
  accentVariables,
  foundationVariables,
  styleVariables,
  themeVariables,
  type CssVariables
} from '../internal/variables'
import { standardStyle } from '../styles'
import type { ThemeCssAccentOptions } from './getThemeCss'

/** How to read each style token once its variables are replaced. */
const readers = {
  fontBody: toFontFamily,
  fontDisplay: toFontFamily,
  fontLabel: toFontFamily,
  fontMono: toFontFamily,
  displayWeight: toWeight,
  displayTracking: toTracking,
  displayTransform: toTextTransform,
  labelWeight: toWeight,
  labelSize: toLength,
  labelTransform: toTextTransform,
  labelTracking: toTracking,

  radiusControl: toLength,
  radiusSurface: toLength,
  radiusCheck: toLength,
  radiusSwitch: toLength,

  strokeWidth: toLength,
  strokeColor: toColor,
  strokeStrong: toColor,
  solidStroke: toColor,

  surface: toColor,
  surfaceBlur: toLength,
  surfacePadding: toLength,
  fieldFill: toColor,
  fieldBlur: toLength,
  fieldBorderWidth: toSides,
  eyebrowFont: toFontFamily,
  eyebrowWeight: toWeight,
  eyebrowTracking: toTracking,
  eyebrowColor: toColor,
  outlineFill: toColor,
  outlineStrokeStrength: toShare,
  outlineTint: toShare,
  outlineFillHover: toOptionalColor,

  shadowControl: toShadows,
  shadowControlHover: toShadows,
  shadowOutline: toShadows,
  shadowSurface: toShadows,
  press: toTransform,
  hoverLift: toTransform,
  hoverTrail: toHatch,
  hoverTrailOffset: toTransform,
  focusRing: toShadows,
  focusRingColor: toColor,

  controlHeightSm: toLength,
  controlHeightMd: toLength,
  controlHeightLg: toLength,
  controlPaddingSm: toLength,
  controlPaddingMd: toLength,
  controlPaddingLg: toLength,
  controlText: toLength
} satisfies Record<keyof StyleTokens, (value: string) => unknown>

/** The tokens of a style as numbers, colors and lists, with lengths in pixels. */
export type ResolvedStyle = {
  [Token in keyof typeof readers]: ReturnType<(typeof readers)[Token]>
}

export interface ResolvedTheme {
  mode?: ThemeMode
  /** The theme's colors, with the accent applied, as `#RRGGBBAA`. */
  colors: Record<string, string>
  style: ResolvedStyle
}

export type ResolveThemeOptions = {
  /** Defaults to `standard`. */
  style?: Style
} & ThemeCssAccentOptions

/** Replaces every `var(--name)` in a value, following variables that use others. */
function replaceVariables(value: string, variables: CssVariables, path: string[] = []): string {
  return value.replaceAll(/var\((--[\w.-]+)\)/gu, (_, name: string) => {
    if (path.includes(name)) throw new Error(`${name} refers to itself`)
    if (!Object.hasOwn(variables, name)) throw new Error(`unknown variable: ${name}`)

    return replaceVariables(variables[name], variables, [...path, name])
  })
}

/**
 * Returns the final values of a theme, style and accent: colors as hex,
 * lengths as pixels, shadows as layers, with no `var()` or `color-mix()` left.
 *
 * It is for renderers that don't read CSS, such as native toolkits. On the web
 * use `getThemeCss` or the `apply*` functions. The values it reads are the
 * kinds the built-in styles use; it throws on others, such as an image as a
 * surface.
 */
export function resolveTheme(options: ResolveThemeOptions): ResolvedTheme {
  const { theme, accent, style = standardStyle } = options

  if (!theme?.colors) {
    throw new Error('[Polaris] Invalid theme provided to resolveTheme')
  }

  if (!style.tokens) {
    throw new Error('[Polaris] Invalid style provided to resolveTheme')
  }

  const mode = options.mode ?? theme.mode
  const accentMode = accent && mode
  const accentColors = accentMode ? accentVariables(accent, accentMode) : undefined

  if (accent && !accentColors) {
    throw new Error('[Polaris] Invalid accent or mode provided to resolveTheme')
  }

  const variables: CssVariables = {
    ...foundationVariables(),
    ...themeVariables(theme),
    ...accentColors,
    ...styleVariables(style)
  }

  const read = <T>(token: string, value: string, reader: (value: string) => T): T => {
    try {
      return reader(replaceVariables(value, variables))
    } catch (error) {
      throw new Error(`[Polaris] resolveTheme can't resolve ${token}: ${String(error)}`, {
        cause: error
      })
    }
  }

  const colors = { ...theme.colors, ...(accent && accentMode ? accent.modes[accentMode] : {}) }

  return {
    mode,
    colors: Object.fromEntries(
      Object.entries(colors).map(([name, value]) => [name, read(name, value, toColor)])
    ),
    style: Object.fromEntries(
      Object.entries(readers).map(([token, reader]) => [
        token,
        read<unknown>(token, style.tokens[token as keyof StyleTokens], reader)
      ])
    ) as ResolvedStyle
  }
}
