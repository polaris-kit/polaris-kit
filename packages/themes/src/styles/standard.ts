import type { Style } from '../types'

/**
 * Standard — the default Polaris look, for products.
 * Hairline strokes, small radii, soft elevation.
 */
export const standardStyle = {
  name: 'standard',
  tokens: {
    fontBody: 'var(--font-family-sans)',
    fontDisplay: 'var(--font-family-sans)',
    fontLabel: 'var(--font-family-sans)',
    fontMono: 'var(--font-family-mono)',
    displayWeight: '700',
    displayTracking: '-0.025em',
    displayTransform: 'none',
    labelWeight: '600',
    labelSize: 'var(--font-size-sm)',
    labelTransform: 'none',
    labelTracking: '0em',

    radiusControl: 'var(--radius-md)',
    radiusSurface: 'var(--radius-lg)',
    radiusCheck: 'var(--radius-sm)',
    radiusSwitch: 'var(--radius-full)',

    strokeWidth: '1px',
    strokeColor: 'var(--color-border)',
    strokeStrong: 'var(--color-border-hover)',
    solidStroke: 'transparent',

    surface: 'var(--color-card)',
    surfaceBlur: '0px',
    surfacePadding: 'var(--space-6)',
    fieldFill: 'transparent',
    fieldBlur: '0px',
    fieldBorderWidth: 'max(var(--style-stroke-width), 1px)',
    eyebrowFont: 'var(--font-family-sans)',
    eyebrowWeight: '600',
    eyebrowTracking: '0.08em',
    eyebrowColor: 'var(--color-muted-foreground)',
    outlineFill: 'transparent',
    outlineStrokeStrength: '100%',
    outlineTint: '100%',
    // `initial` leaves the variable unset, so the button keeps its own tint of its color.
    outlineFillHover: 'initial',

    shadowControl: 'var(--shadow-md)',
    shadowControlHover: 'var(--shadow-lg)',
    shadowOutline: 'none',
    shadowSurface: 'var(--shadow-sm)',
    press: 'scale(0.97)',
    hoverLift: 'none',
    hoverTrail: 'none',
    hoverTrailOffset: 'none',
    focusRing: '0 0 0 2px var(--color-background), 0 0 0 4px var(--style-focus-ring-color)',
    focusRingColor: 'var(--color-primary)',

    controlHeightSm: '2rem',
    controlHeightMd: '2.5rem',
    controlHeightLg: '3rem',
    controlPaddingSm: 'var(--space-3)',
    controlPaddingMd: 'var(--space-4)',
    controlPaddingLg: 'var(--space-6)',
    controlText: 'var(--font-size-sm)'
  }
} as const satisfies Style
