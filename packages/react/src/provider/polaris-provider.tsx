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

export interface PolarisProviderProps {
  /** A built-in theme name or a theme of your own. Defaults to `light`. */
  theme?: ThemeName | Theme
  /** A built-in style name or one made with `createStyle`. Defaults to `standard`. */
  look?: StyleName | Style
  /** Replaces the theme's primary color. */
  accent?: AccentName | Accent
  /** Mode of the accent. Defaults to the theme's `mode`; needed for a theme of your own without one. */
  mode?: ThemeMode
  /** Nonce for the `<style>` tag, for a Content Security Policy. */
  nonce?: string
  children?: ReactNode
}

/**
 * Applies a theme, a look (one of the styles) and an accent to the whole page.
 *
 * Renders their CSS variables on `:root` in a `<style>` tag, so a
 * server-rendered page paints with the theme from the first frame. Use one
 * provider, at the root of the app; for a section with another style, call
 * `applyStyle` on its element.
 */
export function PolarisProvider({
  theme = 'light',
  look = 'standard',
  accent,
  mode,
  nonce,
  children
}: PolarisProviderProps) {
  const css = getThemeCss({
    theme: typeof theme === 'string' ? themes[theme] : theme,
    style: typeof look === 'string' ? styles[look] : look,
    accent: typeof accent === 'string' ? accents[accent] : accent,
    mode
  })

  return (
    <>
      <style nonce={nonce} dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </>
  )
}
