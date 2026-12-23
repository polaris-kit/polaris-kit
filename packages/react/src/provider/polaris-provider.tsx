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

/**
 * `theme` is a built-in theme name or a theme of your own, `light` by
 * default. `accent` replaces the theme's primary color, in the theme's
 * `mode`; a theme of your own without one needs `mode` for an accent.
 */
type PolarisProviderThemeProps =
  | { theme?: ThemeName | Theme; accent?: undefined; mode?: ThemeMode }
  | {
      theme?: ThemeName | (Theme & { mode: ThemeMode })
      accent: AccentName | Accent
      mode?: ThemeMode
    }
  | { theme: Theme; accent: AccentName | Accent; mode: ThemeMode }

export type PolarisProviderProps = PolarisProviderBaseProps & PolarisProviderThemeProps

function byName<T>(map: Record<string, T>, name: string, kind: string): T {
  if (!Object.hasOwn(map, name)) {
    throw new Error(`[Polaris] Unknown ${kind} provided to PolarisProvider: ${name}`)
  }
  return map[name]
}

/**
 * Applies a theme, a look (one of the styles) and an accent to the whole page.
 *
 * Renders their CSS variables on `:root` in a `<style>` tag, so a
 * server-rendered page paints with the theme from the first frame. Use one
 * provider, at the root of the app; for a section with another style, call
 * `applyStyle` on its element.
 */
export function PolarisProvider(props: PolarisProviderProps) {
  const { theme = 'light', look = 'standard', mode, nonce, children } = props
  const themeValue = typeof theme === 'string' ? byName(themes, theme, 'theme') : theme
  const style = typeof look === 'string' ? byName(styles, look, 'look') : look
  const accent =
    typeof props.accent === 'string' ? byName(accents, props.accent, 'accent') : props.accent
  const accentMode = mode ?? themeValue.mode

  if (accent && !accentMode) {
    throw new Error(
      '[Polaris] Invalid accent or mode provided to PolarisProvider: a theme without a mode needs one for an accent'
    )
  }

  const css = getThemeCss(
    accent && accentMode
      ? { theme: themeValue, style, accent, mode: accentMode }
      : { theme: themeValue, style, mode }
  )

  return (
    <>
      <style nonce={nonce} dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </>
  )
}
