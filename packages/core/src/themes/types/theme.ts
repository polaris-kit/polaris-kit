export type ThemeMode = 'light' | 'dark'

export type ThemeName = 'light' | 'dark' | 'paperLight' | 'paperDark'

export type Theme = {
  /** Whether the theme is light or dark; picks the mode of an accent in `getThemeCss`. */
  mode?: ThemeMode
  colors: Record<string, string>
  [key: string]: unknown
}
