import type { Accent, Style, Theme, ThemeMode } from '../types'

import {
  accentVariables,
  foundationVariables,
  styleVariables,
  themeVariables,
  type CssVariables
} from '../internal/variables'

interface ThemeCssBaseOptions {
  style?: Style
  /** Include the foundation tokens (`--space-*`, `--radius-*`...). Defaults to `true`. */
  foundation?: boolean
  /** Selector of the generated rule. Defaults to `:root`. */
  selector?: string
}

/**
 * An accent needs a mode: the theme's `mode`, or `mode` here for a theme
 * without one.
 */
export type ThemeCssAccentOptions =
  | { theme: Theme; accent?: undefined; mode?: ThemeMode }
  | { theme: Theme & { mode: ThemeMode }; accent: Accent; mode?: ThemeMode }
  | { theme: Theme; accent?: Accent; mode: ThemeMode }

export type ThemeCssOptions = ThemeCssBaseOptions & ThemeCssAccentOptions

/**
 * Characters that could end the declaration or the rule, or close the
 * `<style>` tag the CSS is rendered in.
 */
const unsafe = /[;{}<]/u

/**
 * Escapes the characters a CSS identifier can't hold, so `--space-0.5`
 * becomes `--space-0\.5`. The DOM accepts the raw name from
 * `setProperty`, but a stylesheet would drop the declaration.
 */
function escapeName(name: string) {
  return name.replaceAll(/[^\w-]/gu, '\\$&')
}

/**
 * Returns the CSS variables of a theme, style and accent as one rule, the
 * same variables `applyFoundationTokens`, `applyTheme`, `applyAccent` and
 * `applyStyle` write on an element.
 *
 * Unlike those functions it doesn't touch the DOM, so the result can be
 * rendered on the server in a `<style>` tag and the page paints with the
 * theme from the first frame. It doesn't set `data-style` or `data-accent`.
 */
export function getThemeCss(options: ThemeCssOptions): string {
  const { theme, style, accent, mode, foundation = true, selector = ':root' } = options

  if (!theme || !theme.colors) {
    throw new Error('[Polaris] Invalid theme provided to getThemeCss')
  }

  if (!selector.trim() || unsafe.test(selector)) {
    throw new Error(`[Polaris] Invalid selector provided to getThemeCss: ${selector}`)
  }

  const variables: CssVariables = {
    ...(foundation ? foundationVariables() : {}),
    ...themeVariables(theme)
  }

  if (accent) {
    const accentMode = mode ?? theme.mode
    const colors = accentMode ? accentVariables(accent, accentMode) : undefined

    if (!colors) {
      throw new Error('[Polaris] Invalid accent or mode provided to getThemeCss')
    }

    Object.assign(variables, colors)
  }

  if (style) {
    if (!style.tokens) {
      throw new Error('[Polaris] Invalid style provided to getThemeCss')
    }

    Object.assign(variables, styleVariables(style))
  }

  const declarations = Object.entries(variables).map(([name, value]) => {
    if (unsafe.test(value)) {
      throw new Error(`[Polaris] Invalid CSS value for ${name}: ${value}`)
    }

    return `  ${escapeName(name)}: ${value};`
  })

  return `${selector} {\n${declarations.join('\n')}\n}\n`
}
