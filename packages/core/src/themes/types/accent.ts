import type { ThemeMode } from './theme'

/**
 * Accent axis: replaces the `primary` color family of the active theme.
 */
export type AccentName = 'blue' | 'green' | 'ink' | 'olive'

export interface AccentColors {
  primary: string
  primaryHover: string
  primaryActive: string
  primaryForeground: string
}

export interface Accent {
  name: string
  modes: Record<ThemeMode, AccentColors>
}
