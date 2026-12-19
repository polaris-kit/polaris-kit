import { createStyle } from './createStyle'

/**
 * Brutal — the portfolio (mateusneiva.com).
 *
 * Square everything, hairline strokes, no resting shadows. Lora headings over
 * Space Grotesk. On hover a button lifts 4px up-left and leaves a hatched
 * trail in the primary color behind it; pressing drops it back in place.
 * Pairs with the olive accent on the paper theme. Load Lora, Space Grotesk and
 * IBM Plex Mono in your app.
 */
export const brutalStyle = createStyle('brutal', {
  fontBody: '"Space Grotesk", var(--font-family-sans)',
  fontDisplay: 'Lora, var(--font-family-serif)',
  fontLabel: '"Space Grotesk", var(--font-family-sans)',
  fontMono: '"IBM Plex Mono", var(--font-family-mono)',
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
  // Inputs are a single underline on the canvas, as on the site.
  fieldFill: 'transparent',
  fieldBorderWidth: '0 0 1px 0',
  eyebrowFont: '"IBM Plex Mono", var(--font-family-mono)',
  eyebrowWeight: '500',
  eyebrowTracking: '0.18em',
  eyebrowColor: 'var(--color-primary)',
  outlineFill: 'var(--color-muted)',
  outlineFillHover: 'color-mix(in srgb, var(--color-foreground) 8%, var(--color-muted))',
  outlineStrokeStrength: '0%',
  outlineTint: '0%',

  shadowControl: 'none',
  shadowControlHover: 'none',
  shadowSurface: 'none',
  press: 'none',
  hoverLift: 'translate(-4px, -4px)',
  hoverTrail:
    'repeating-linear-gradient(135deg, var(--color-primary) 0 1px, transparent 1px 4px), var(--color-background)',
  hoverTrailOffset: 'translate(4px, 4px)',

  controlHeightSm: '2.5rem',
  controlHeightMd: '3rem',
  controlHeightLg: '3.25rem',
  controlPaddingSm: 'var(--space-4)',
  controlPaddingMd: 'var(--space-5)',
  controlPaddingLg: 'var(--space-6)'
})
