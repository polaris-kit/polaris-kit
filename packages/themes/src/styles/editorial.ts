import { createStyle } from './createStyle'

/**
 * Editorial — serif headlines over a quiet grid, for portfolios
 * (mateusneiva.com). Lora headings, Space Grotesk body and controls,
 * IBM Plex Mono for eyebrows; square corners, hairlines, no shadows.
 * Load the three families in your app; each falls back to the sans/serif/mono stack.
 */
export const editorialStyle = createStyle('editorial', {
  fontBody: '"Space Grotesk", var(--font-family-sans)',
  fontDisplay: 'Lora, var(--font-family-serif)',
  fontLabel: '"Space Grotesk", var(--font-family-sans)',
  displayWeight: '500',
  displayTracking: '-0.035em',
  labelWeight: '500',

  radiusControl: 'var(--radius-none)',
  radiusSurface: 'var(--radius-none)',
  radiusCheck: 'var(--radius-none)',
  radiusSwitch: 'var(--radius-none)',

  strokeColor: 'color-mix(in srgb, var(--color-foreground) 15%, transparent)',
  strokeStrong: 'color-mix(in srgb, var(--color-foreground) 30%, transparent)',

  surface: 'var(--color-card)',
  surfacePadding: 'var(--space-8)',
  outlineFill: 'var(--color-card)',
  outlineStrokeStrength: '0%',
  outlineTint: '0%',

  shadowControl: 'none',
  shadowControlHover: 'none',
  shadowSurface: 'none',
  press: 'none',

  controlHeightMd: '2.75rem',
  controlPaddingMd: 'var(--space-5)',
  controlPaddingLg: 'var(--space-6)',
  controlHeightLg: '3.25rem'
})
