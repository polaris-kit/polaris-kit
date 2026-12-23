import type { JSX, ReactNode } from 'react'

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
  /** Replaces the theme's primary color, in the mode of the theme it is shown with. */
  accent?: AccentName | Accent
  /** Nonce for the `<style>` tag, for a Content Security Policy. */
  nonce?: string
  children?: ReactNode
}

interface FixedThemeProps {
  /** A built-in theme name or a theme of your own. Defaults to `light`. */
  theme?: ThemeName | Theme
  /** Mode of the accent. Defaults to the theme's `mode`; needed for a theme of your own without one. */
  mode?: ThemeMode
}

interface ColorModeThemeProps {
  /** Theme shown in light mode. */
  lightTheme: ThemeName | Theme
  /** Theme shown when `<html>` has `data-color-mode="dark"`, set by `ColorModeScript` and `useColorMode`. */
  darkTheme: ThemeName | Theme
}

export type PolarisProviderProps =
  | (PolarisProviderBaseProps & FixedThemeProps)
  | (PolarisProviderBaseProps & ColorModeThemeProps)

type AnyProviderProps = PolarisProviderBaseProps &
  Partial<FixedThemeProps> &
  Partial<ColorModeThemeProps>

const toTheme = (theme: ThemeName | Theme) => (typeof theme === 'string' ? themes[theme] : theme)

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
export function PolarisProvider(props: PolarisProviderBaseProps & FixedThemeProps): JSX.Element
export function PolarisProvider(props: PolarisProviderBaseProps & ColorModeThemeProps): JSX.Element
export function PolarisProvider(props: AnyProviderProps): JSX.Element {
  const { look = 'standard', nonce, children } = props
  const style = typeof look === 'string' ? styles[look] : look
  const accent = typeof props.accent === 'string' ? accents[props.accent] : props.accent
  const hasPair = props.lightTheme !== undefined || props.darkTheme !== undefined

  if (hasPair && (props.theme !== undefined || !props.lightTheme || !props.darkTheme)) {
    throw new Error('[Polaris] PolarisProvider takes either theme or lightTheme and darkTheme')
  }

  const css =
    props.lightTheme && props.darkTheme
      ? getThemeCss({ theme: toTheme(props.lightTheme), style, accent, mode: 'light' }) +
        darkModeCss(toTheme(props.darkTheme), accent)
      : getThemeCss({ theme: toTheme(props.theme ?? 'light'), style, accent, mode: props.mode })

  return (
    <>
      <style nonce={nonce} dangerouslySetInnerHTML={{ __html: css }} />
      {children}
    </>
  )
}
