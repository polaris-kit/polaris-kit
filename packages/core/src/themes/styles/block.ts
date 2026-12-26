import type { StyleDefinition } from '../types'
import { defineStyle } from './defineStyle'
import { standardDefinition } from './standard'

/**
 * Block — heavy, square streetwear-store type (Softness). Geist black
 * uppercase headlines, small bold uppercase control labels, square
 * corners, hairline fields and one soft drop shadow under solid buttons.
 * Pairs with the ink accent. Load Geist in your app.
 */
export const blockDefinition: StyleDefinition = {
  ...standardDefinition,

  fontBody: { families: ['Geist'], fallback: 'sans' },
  fontDisplay: { families: ['Geist'], fallback: 'sans' },
  fontLabel: { families: ['Geist'], fallback: 'sans' },
  displayWeight: 900,
  displayTracking: -0.05,
  displayTransform: 'uppercase',
  labelWeight: 700,
  labelTransform: 'uppercase',
  labelTracking: 0.1,

  radiusControl: 'none',
  radiusSurface: 'none',
  radiusCheck: 'none',
  radiusSwitch: 'none',

  shadowControl: [{ y: 10, blur: 25, spread: -5, color: '#000000', alpha: 0.25 }],
  shadowControlHover: [{ y: 14, blur: 30, spread: -6, color: '#000000', alpha: 0.3 }],
  shadowSurface: 'none',
  press: { scale: 0.98 },

  controlHeightMd: 44,
  controlPaddingSm: 5,
  controlPaddingMd: 6,
  controlPaddingLg: 8,
  labelSize: 'xs',
  fontMono: { families: ['Geist Mono'], fallback: 'mono' },
  eyebrowFont: { families: ['Geist'], fallback: 'sans' },
  eyebrowWeight: 700,
  eyebrowTracking: 0.1
}

export const blockStyle = defineStyle('block', blockDefinition)
