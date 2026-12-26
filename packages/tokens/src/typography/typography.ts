/**
 * Polaris UI
 * Design Tokens - Typography
 */

import { mapScale, toFontFamily, toRem } from '../css'

/** Family names in order of preference. */
export const fontFamilies = {
  sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],

  serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],

  mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace']
} as const

export const fontFamily = /* @__PURE__ */ mapScale(fontFamilies, toFontFamily)

/** The scale in pixels. */
export const fontSizePixels = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
  '7xl': 72,
  '8xl': 96,
  '9xl': 128
} as const

/** The scale in `rem`, to respect the user's root font size. */
export const fontSize = /* @__PURE__ */ mapScale(fontSizePixels, toRem)

export const fontWeight = {
  thin: 100,
  extraLight: 200,
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extraBold: 800,
  black: 900
} as const

export const lineHeight = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2
} as const

/** Multiples of the font size. */
export const letterSpacingRatios = {
  tighter: -0.05,
  tight: -0.025,
  normal: 0,
  wide: 0.025,
  wider: 0.05,
  widest: 0.1
} as const

export const letterSpacing = {
  .../* @__PURE__ */ mapScale(letterSpacingRatios, (ratio) => `${ratio}em`),
  normal: '0'
}

export type FontFamilyToken = keyof typeof fontFamily
export type FontSizeToken = keyof typeof fontSize
export type FontWeightToken = keyof typeof fontWeight
export type LineHeightToken = keyof typeof lineHeight
export type LetterSpacingToken = keyof typeof letterSpacing

export const typography = {
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing
} as const
