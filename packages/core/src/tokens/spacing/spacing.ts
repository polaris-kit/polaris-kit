/**
 * Polaris UI
 * Design Tokens - Spacing
 *
 * Base spacing scale inspired by Tailwind CSS.
 */

import { mapScale, toRem } from '../css'

/** The scale in pixels. */
export const spacingPixels = {
  0: 0,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
  36: 144,
  40: 160,
  44: 176,
  48: 192,
  52: 208,
  56: 224,
  60: 240,
  64: 256,
  72: 288,
  80: 320,
  96: 384
} as const

/** The scale in `rem`, to respect the user's root font size. */
export const spacing = /* @__PURE__ */ mapScale(spacingPixels, toRem)

/**
 * Semantic aliases.
 *
 * Useful when you don't want to depend on numeric values.
 */

export const space = {
  none: spacing[0],

  xs: spacing[1],
  sm: spacing[2],
  md: spacing[4],
  lg: spacing[6],
  xl: spacing[8],

  '2xl': spacing[12],
  '3xl': spacing[16],
  '4xl': spacing[24],
  '5xl': spacing[32],
  '6xl': spacing[48]
} as const

export type SpacingToken = keyof typeof spacing
export type SpaceToken = keyof typeof space
