import type { StyleDefinition } from '../types'
import { defineStyle } from './defineStyle'

/**
 * Standard — the default Polaris look, for products.
 * Hairline strokes, small radii, soft elevation.
 */
export const standardDefinition: StyleDefinition = {
  fontBody: { fallback: 'sans' },
  fontDisplay: { fallback: 'sans' },
  fontLabel: { fallback: 'sans' },
  fontMono: { fallback: 'mono' },
  displayWeight: 700,
  displayTracking: -0.025,
  displayTransform: 'none',
  labelWeight: 600,
  labelSize: 'sm',
  labelTransform: 'none',
  labelTracking: 0,

  radiusControl: 'md',
  radiusSurface: 'lg',
  radiusCheck: 'sm',
  radiusSwitch: 'full',

  strokeWidth: 1,
  strokeColor: 'border',
  strokeStrong: 'borderHover',
  solidStroke: 'transparent',

  surface: 'card',
  surfaceBlur: 'none',
  surfacePadding: 6,
  fieldFill: 'transparent',
  fieldBlur: 'none',
  fieldBorderWidth: 'outline',
  eyebrowFont: { fallback: 'sans' },
  eyebrowWeight: 600,
  eyebrowTracking: 0.08,
  eyebrowColor: 'mutedForeground',
  outlineFill: 'transparent',
  outlineStrokeStrength: 1,
  outlineTint: 1,
  outlineFillHover: null,

  shadowControl: 'md',
  shadowControlHover: 'lg',
  shadowOutline: 'none',
  shadowSurface: 'sm',
  press: { scale: 0.97 },
  hoverLift: null,
  hoverTrail: null,
  hoverTrailOffset: null,
  focusRing: { gap: 2, width: 2 },
  focusRingColor: 'primary',

  controlHeightSm: 32,
  controlHeightMd: 40,
  controlHeightLg: 48,
  controlPaddingSm: 3,
  controlPaddingMd: 4,
  controlPaddingLg: 6,
  controlText: 'sm'
}

export const standardStyle = defineStyle('standard', standardDefinition)
