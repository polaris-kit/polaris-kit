/**
 * Polaris UI
 * Design Tokens - Shadows
 *
 * Shadow scale inspired by Tailwind CSS and Material Design.
 */

import { mapScale, toBoxShadow, type ShadowLayer } from '../css'

const black = '#000000'

/** The layers of each shadow, from front to back. */
export const shadowLayers = {
  none: [],
  xs: [{ y: 1, blur: 2, color: black, alpha: 0.05 }],
  sm: [
    { y: 1, blur: 2, color: black, alpha: 0.06 },
    { y: 1, blur: 3, color: black, alpha: 0.1 }
  ],
  md: [
    { y: 4, blur: 6, color: black, alpha: 0.07 },
    { y: 2, blur: 4, color: black, alpha: 0.06 }
  ],
  lg: [
    { y: 10, blur: 15, color: black, alpha: 0.1 },
    { y: 4, blur: 6, color: black, alpha: 0.05 }
  ],
  xl: [
    { y: 20, blur: 25, color: black, alpha: 0.12 },
    { y: 8, blur: 10, color: black, alpha: 0.05 }
  ],
  '2xl': [{ y: 25, blur: 50, color: black, alpha: 0.25 }],

  inner: [{ y: 2, blur: 4, color: black, alpha: 0.06, inset: true }],
  focus: [{ spread: 3, color: '#3B82F6', alpha: 0.45 }]
} as const satisfies Record<string, readonly ShadowLayer[]>

export const shadow = /* @__PURE__ */ mapScale(shadowLayers, toBoxShadow)

export type ShadowsToken = keyof typeof shadow
