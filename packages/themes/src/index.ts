/**
 * Polaris UI
 * Themes Public API
 *
 * This package is responsible for:
 * - Providing light/dark themes, styles and accents
 * - Applying themes at runtime (CSS variables)
 * - Exposing theme engine utilities
 */

/* ---------------------------------- */
/* Themes */
/* ---------------------------------- */

export { darkTheme, lightTheme, paperDarkTheme, paperLightTheme, themes } from './themes'

/* ---------------------------------- */
/* Styles & accents */
/* ---------------------------------- */

export {
  styles,
  createStyle,
  standardStyle,
  softStyle,
  brutalStyle,
  glassStyle,
  blockStyle
} from './styles'

export { accents, blueAccent, greenAccent, inkAccent, oliveAccent } from './accents'

/* ---------------------------------- */
/* Theme engine */
/* ---------------------------------- */

export {
  createTheme,
  applyTheme,
  applyFoundationTokens,
  applyStyle,
  applyAccent,
  getThemeCss
} from './engine'
export type { ThemeCssOptions } from './engine'

/* ---------------------------------- */
/* Types */
/* ---------------------------------- */

export type {
  Theme,
  ThemeMode,
  ThemeName,
  Style,
  StyleName,
  StyleTokens,
  Accent,
  AccentName,
  AccentColors
} from './types'
