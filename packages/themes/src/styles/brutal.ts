import { createStyle } from './createStyle'

/**
 * Brutal — raw, for portfolios. Square corners, thick ink strokes,
 * hard offset shadows that "sink" on press, mono uppercase labels.
 */
export const brutalStyle = createStyle('brutal', {
  fontDisplay: '"Space Grotesk", var(--font-family-sans)',
  fontLabel: 'var(--font-family-mono)',
  displayTracking: '-0.04em',
  labelTransform: 'uppercase',
  labelTracking: '0.05em',

  radiusControl: 'var(--radius-none)',
  radiusSurface: 'var(--radius-none)',
  radiusCheck: 'var(--radius-none)',
  radiusSwitch: 'var(--radius-none)',

  strokeWidth: '2px',
  strokeColor: 'var(--color-foreground)',
  strokeStrong: 'var(--color-foreground)',
  solidStroke: 'var(--color-foreground)',

  surface: 'var(--color-background)',

  shadowControl: '4px 4px 0 var(--color-foreground)',
  shadowControlHover: '6px 6px 0 var(--color-foreground)',
  shadowOutline: '4px 4px 0 var(--color-foreground)',
  shadowSurface: '8px 8px 0 var(--color-foreground)',
  press: 'translate(3px, 3px)',

  // Thick strokes and tracked mono caps need more room than standard.
  controlHeightSm: '2.25rem',
  controlHeightMd: '2.75rem',
  controlHeightLg: '3.25rem',
  controlPaddingSm: 'var(--space-4)',
  controlPaddingMd: 'var(--space-6)',
  controlPaddingLg: 'var(--space-8)',
  focusRing: '0 0 0 3px var(--color-background), 0 0 0 6px var(--style-focus-ring-color)',
  focusRingColor: 'var(--color-foreground)'
})
