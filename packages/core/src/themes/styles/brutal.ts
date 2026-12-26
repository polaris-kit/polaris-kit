import type { StyleDefinition } from '../types'
import { defineStyle } from './defineStyle'
import { standardDefinition } from './standard'

/**
 * Brutal — the portfolio (mateusneiva.com).
 *
 * Square everything, hairline strokes, no resting shadows. Lora headings over
 * Space Grotesk. On hover a button lifts 4px up-left and leaves a hatched
 * trail in the primary color behind it; pressing drops it back in place.
 * Pairs with the olive accent on the paper theme. Load Lora, Space Grotesk and
 * IBM Plex Mono in your app.
 */
export const brutalDefinition: StyleDefinition = {
  ...standardDefinition,

  fontBody: { families: ['Space Grotesk'], fallback: 'sans' },
  fontDisplay: { families: ['Lora'], fallback: 'serif' },
  fontLabel: { families: ['Space Grotesk'], fallback: 'sans' },
  fontMono: { families: ['IBM Plex Mono'], fallback: 'mono' },
  displayWeight: 500,
  displayTracking: -0.035,
  labelWeight: 500,

  radiusControl: 'none',
  radiusSurface: 'none',
  radiusCheck: 'none',
  radiusSwitch: 'none',

  strokeColor: { color: 'foreground', amount: 0.15 },
  strokeStrong: { color: 'foreground', amount: 0.3 },

  surface: 'card',
  fieldFill: 'transparent',
  // Inputs are a single underline on the canvas, as on the site.
  fieldBorderWidth: 'underline',
  eyebrowFont: { families: ['IBM Plex Mono'], fallback: 'mono' },
  eyebrowWeight: 500,
  eyebrowTracking: 0.18,
  eyebrowColor: 'primary',
  outlineFill: 'muted',
  outlineFillHover: { color: 'foreground', amount: 0.08, over: 'muted' },
  outlineStrokeStrength: 0,
  outlineTint: 0,

  shadowControl: 'none',
  shadowControlHover: 'none',
  shadowSurface: 'none',
  press: null,
  hoverLift: { x: -4, y: -4 },
  hoverTrail: { color: 'primary', angle: 135, lineWidth: 1, gap: 3, background: 'background' },
  hoverTrailOffset: { x: 4, y: 4 },

  controlHeightSm: 40,
  controlHeightMd: 48,
  controlHeightLg: 52,
  controlPaddingSm: 4,
  controlPaddingMd: 5,
  controlPaddingLg: 6
}

export const brutalStyle = defineStyle('brutal', brutalDefinition)
