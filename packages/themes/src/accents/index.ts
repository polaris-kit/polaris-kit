import { colors } from '@polaris-kit/tokens'
import type { Accent, AccentName } from '../types'
import { darkTheme, lightTheme } from '../themes'

/**
 * Blue — the themes' own primary. Applying it restores the default.
 */
export const blueAccent = {
  name: 'blue',
  modes: {
    light: {
      primary: lightTheme.colors.primary,
      primaryHover: lightTheme.colors.primaryHover,
      primaryActive: lightTheme.colors.primaryActive,
      primaryForeground: lightTheme.colors.primaryForeground
    },
    dark: {
      primary: darkTheme.colors.primary,
      primaryHover: darkTheme.colors.primaryHover,
      primaryActive: darkTheme.colors.primaryActive,
      primaryForeground: darkTheme.colors.primaryForeground
    }
  }
} as const satisfies Accent

/**
 * Green — e.g. the Licht launcher. Light uses green-700 so white text
 * stays above 4.5:1.
 */
export const greenAccent = {
  name: 'green',
  modes: {
    light: {
      primary: colors.green[700],
      primaryHover: colors.green[800],
      primaryActive: colors.green[900],
      primaryForeground: colors.white
    },
    dark: {
      primary: colors.green[400],
      primaryHover: colors.green[300],
      primaryActive: colors.green[500],
      primaryForeground: colors.zinc[950]
    }
  }
} as const satisfies Accent

/**
 * Ink — monochrome primary, for portfolios (pairs with the brutal style).
 */
export const inkAccent = {
  name: 'ink',
  modes: {
    light: {
      primary: colors.zinc[900],
      primaryHover: colors.zinc[800],
      primaryActive: colors.black,
      primaryForeground: colors.white
    },
    dark: {
      primary: colors.zinc[50],
      primaryHover: colors.zinc[200],
      primaryActive: colors.white,
      primaryForeground: colors.zinc[950]
    }
  }
} as const satisfies Accent

/**
 * Olive — the portfolio's accent (mateusneiva.com): olive on paper in
 * light, lime on near-black in dark. Values are taken from the site; the
 * token palette has no olive/lime scale.
 */
export const oliveAccent = {
  name: 'olive',
  modes: {
    light: {
      primary: '#415B16',
      primaryHover: '#344A10',
      primaryActive: '#2A3C0C',
      primaryForeground: '#FAFCF4'
    },
    dark: {
      primary: '#BEF264',
      primaryHover: '#D9F99D',
      primaryActive: '#A3E635',
      primaryForeground: '#111210'
    }
  }
} as const satisfies Accent

/**
 * Every built-in accent, keyed by name.
 */
export const accents: Record<AccentName, Accent> = {
  blue: blueAccent,
  green: greenAccent,
  ink: inkAccent,
  olive: oliveAccent
}
