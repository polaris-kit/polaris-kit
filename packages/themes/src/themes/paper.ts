import { colors } from '@polaris-kit/tokens'

/**
 * Paper — the warm, off-white canvas of mateusneiva.com.
 *
 * Neutrals are a green-tinted stone instead of zinc, and primary is the
 * portfolio olive. Pair it with the brutal style:
 * `applyTheme(paperLightTheme)` + `applyStyle(styles.brutal)`.
 */
export const paperLightTheme = {
  mode: 'light' as const,
  colors: {
    /* Surfaces */
    background: '#E8E7E0',
    foreground: '#181B16',

    muted: '#DBDCD2',
    mutedForeground: '#4E5349',

    card: '#F3F2ED',
    cardForeground: '#181B16',

    /* Borders: the ink at 15% and 30% over the canvas */
    border: '#C9C8C2',
    borderHover: '#AAAAA3',

    /* Primary (olive) */
    primary: '#415B16',
    primaryHover: '#344A10',
    primaryActive: '#2A3C0C',
    primaryForeground: '#FAFCF4',

    /* Secondary */
    secondary: '#DBDCD2',
    secondaryHover: '#CFD0C5',
    secondaryActive: '#C3C4B8',
    secondaryForeground: '#181B16',

    /* Accent */
    accent: '#415B16',
    accentHover: '#344A10',
    accentActive: '#2A3C0C',
    accentForeground: '#FAFCF4',

    /* States */
    success: colors.green[700],
    successHover: colors.green[800],
    successForeground: '#FAFCF4',
    warning: colors.amber[600],
    warningHover: colors.amber[700],
    warningForeground: '#181B16',
    danger: colors.red[700],
    dangerHover: colors.red[800],
    dangerForeground: '#FAFCF4',
    info: colors.blue[700],

    /* Text helpers */
    textMuted: '#4E5349',
    textDisabled: '#98968D',
    textSubtle: '#585D51'
  }
} as const

export const paperDarkTheme = {
  mode: 'dark' as const,
  colors: {
    /* Surfaces */
    background: '#111210',
    foreground: '#E7E5E4',

    muted: '#24271F',
    mutedForeground: '#A8A29E',

    card: '#191B17',
    cardForeground: '#E7E5E4',

    /* Borders: the ink at 15% and 30% over the canvas */
    border: '#31322F',
    borderHover: '#515150',

    /* Primary (lime) */
    primary: '#BEF264',
    primaryHover: '#D9F99D',
    primaryActive: '#A3E635',
    primaryForeground: '#111210',

    /* Secondary */
    secondary: '#24271F',
    secondaryHover: '#2F3329',
    secondaryActive: '#3A3F33',
    secondaryForeground: '#E7E5E4',

    /* Accent */
    accent: '#BEF264',
    accentHover: '#D9F99D',
    accentActive: '#A3E635',
    accentForeground: '#111210',

    /* States */
    success: colors.green[400],
    successHover: colors.green[300],
    successForeground: '#111210',
    warning: colors.amber[400],
    warningHover: colors.amber[300],
    warningForeground: '#111210',
    danger: colors.red[300],
    dangerHover: colors.red[200],
    dangerForeground: '#111210',
    info: colors.blue[400],

    /* Text helpers */
    textMuted: '#A8A29E',
    textDisabled: '#58594F',
    textSubtle: '#98968D'
  }
} as const
