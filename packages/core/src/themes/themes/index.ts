import type { Theme, ThemeMode, ThemeName } from '../types'
import { lightTheme } from './light'
import { darkTheme } from './dark'
import { paperDarkTheme, paperLightTheme } from './paper'

export { lightTheme, darkTheme, paperLightTheme, paperDarkTheme }

/**
 * Every built-in theme, keyed by name.
 */
export const themes: Record<ThemeName, Theme & { mode: ThemeMode }> = {
  light: lightTheme,
  dark: darkTheme,
  paperLight: paperLightTheme,
  paperDark: paperDarkTheme
}
