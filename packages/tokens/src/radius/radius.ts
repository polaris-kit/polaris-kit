/**
 * Polaris UI
 * Design Tokens - Border Radius
 *
 * Border radius scale inspired by Tailwind CSS.
 */

import { mapScale, toRem } from '../css'

/** The scale in pixels. */
export const radiusPixels = {
  none: 0,

  xs: 2,
  sm: 4,
  md: 6,
  lg: 8,

  xl: 12,
  '2xl': 16,
  '3xl': 24,

  full: 9999
} as const

/** The scale in `rem`. The ends stay in pixels: they don't depend on the font size. */
export const radius = {
  .../* @__PURE__ */ mapScale(radiusPixels, toRem),
  none: '0px',
  full: '9999px'
}

export type RadiusToken = keyof typeof radius
