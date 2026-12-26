/**
 * Polaris UI
 * Design Tokens - Blur
 *
 * Contains both primitive blur values and semantic backdrop blur tokens.
 */

import { mapScale } from '../css'

/** The scale in pixels. */
export const blurPixels = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  '3xl': 40
} as const

export const blur = /* @__PURE__ */ mapScale(blurPixels, (pixels) => `${pixels}px`)

/**
 * Semantic backdrop blur tokens.
 *
 * These are used for overlays, modals, dialogs, etc.
 * They map to primitive blur values.
 */
export const backdropBlur = {
  none: blur.none,
  sm: blur.sm,
  md: blur.md,
  lg: blur.lg,
  xl: blur.xl
} as const

export type BlurToken = keyof typeof blur
export type BackdropBlurToken = keyof typeof backdropBlur
