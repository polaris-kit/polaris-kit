import type { ReactNode } from 'react'

import {
  accents,
  getThemeCss,
  styles,
  themes,
  type Accent,
  type AccentName,
  type Style,
  type StyleName,
  type Theme,
  type ThemeMode,
  type ThemeName
} from '@polaris-kit/themes'

interface PolarisProviderBaseProps {
  /** A built-in style name or one made with `createStyle`. Defaults to `standard`. */
  look?: StyleName | Style
  /** Nonce for the `<style>` tag, for a Content Security Policy. */
  nonce?: string
  children?: ReactNode
}

interface NoColorModeProps {
  lightTheme?: undefined
  darkTheme?: undefined
}

/**
 * `theme` is a built-in theme name or a theme of your own, `light` by
 * default. `accent` replaces the theme's primary color, in the theme's
 * `mode`; a theme of your own without one needs `mode` for an accent.
 */
type FixedThemeProps = NoColorModeProps &
  (
    | { theme?: ThemeName | Theme; accent?: undefined; mode?: ThemeMode }
    | {
        theme?: ThemeName | (Theme & { mode: ThemeMode })
        accent: AccentName | Accent
        mode?: ThemeMode
      }
    | { theme: Theme; accent: AccentName | Accent; mode: ThemeMode }
  )

interface ColorModeThemeProps {
  /** Theme shown in light mode. */
  lightTheme: ThemeName | Theme
  /** Theme shown when `<html>` has `data-color-mode="dark"`, set by `ColorModeScript` and `useColorMode`. */
  darkTheme: ThemeName | Theme
  /** Replaces the primary color of both themes, each in its own mode. */
  accent?: AccentName | Accent
  theme?: undefined
  mode?: undefined
}

export type PolarisProviderProps = PolarisProviderBaseProps &
  (FixedThemeProps | ColorModeThemeProps)

function byName<T>(map: Record<string, T>, name: string, kind: string): T {
  if (!Object.hasOwn(map, name)) {
    throw new Error(`[Polaris] Unknown ${kind} provided to PolarisProvider: ${name}`)
  }
  return map[name]
}

const toTheme = (theme: ThemeName | Theme) =>
  typeof theme === 'string' ? byName(themes, theme, 'theme') : theme

/** One theme, with the accent in the theme's mode unless `mode` is given. */
function fixedThemeCss(theme: Theme, style: Style, accent?: Accent, mode?: ThemeMode) {
  const accentMode = mode ?? theme.mode

  if (accent && !accentMode) {
    throw new Error(
      '[Polaris] Invalid accent or mode provided to PolarisProvider: a theme without a mode needs one for an accent'
    )
  }

  return getThemeCss(
    accent && accentMode ? { theme, style, accent, mode: accentMode } : { theme, style, mode }
  )
}

/** The dark theme's colors, for dark mode and, before the mode is known, for a dark system. */
function darkModeCss(theme: Theme, accent: Accent | undefined) {
  const css = (selector: string) =>
    getThemeCss({ theme, accent, mode: 'dark', foundation: false, selector })

  return `${css(':root[data-color-mode="dark"]')}@media (prefers-color-scheme: dark) {\n${css(':root:not([data-color-mode])')}}\n`
}

/**
 * Applies a theme, a look (one of the styles) and an accent to the whole page.
 *
 * Renders their CSS variables on `:root` in a `<style>` tag, so a
 * server-rendered page paints with the theme from the first frame. With
 * `lightTheme` and `darkTheme` it renders both, and `data-color-mode` on
 * `<html>` (see `ColorModeScript`) picks one. Use one provider, at the root of
 * the app; for a section with another style, call `applyStyle` on its element.
 */
export function PolarisProvider(props: PolarisProviderProps) {
  const { look = 'standard', nonce, children } = props
  const style = typeof look === 'string' ? byName(styles, look, 'look') : look
  const accent =
    typeof props.accent === 'string' ? byName(accents, props.accent, 'accent') : props.accent
  const hasPair = props.lightTheme !== undefined || props.darkTheme !== undefined

  if (hasPair && (props.theme !== undefined || !props.lightTheme || !props.darkTheme)) {
    throw new Error('[Polaris] PolarisProvider takes either theme or lightTheme and darkTheme')
  }

  const css =
    props.lightTheme && props.darkTheme
      ? getThemeCss({ theme: toTheme(props.lightTheme), style, accent, mode: 'light' }) +
        darkModeCss(toTheme(props.darkTheme), accent)
      : fixedThemeCss(toTheme(props.theme ?? 'light'), style, accent, props.mode)

  return (
    <>
      <style nonce={nonce} dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </>
  )
}
