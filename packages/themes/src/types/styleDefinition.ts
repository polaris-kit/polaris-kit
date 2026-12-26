import type {
  BlurToken,
  FontFamilyToken,
  FontSizeToken,
  RadiusToken,
  ShadowLayer,
  ShadowsToken,
  SpacingToken
} from '@polaris-kit/tokens'

import type { lightTheme } from '../themes/light'

type ColorName = keyof typeof lightTheme.colors

/** A theme color, or some of it mixed over another (over nothing by default). */
export type StyleColor =
  | ColorName
  | 'transparent'
  | {
      color: ColorName
      /** From 0 to 1. */
      amount: number
      over?: ColorName
    }

export interface StyleFont {
  /** Families to try before the fallback. */
  families?: readonly string[]
  fallback: FontFamilyToken
}

/** Layers of its own, or a shadow token. */
export type StyleShadow = ShadowsToken | readonly ShadowLayer[]

/** Distance in pixels. */
export interface StyleOffset {
  x: number
  y: number
}

/** Diagonal lines over a background. Lengths are in pixels. */
export interface StyleHatch {
  color: StyleColor
  /** Direction in which the lines repeat, in degrees. */
  angle: number
  lineWidth: number
  /** Space between two lines. */
  gap: number
  background: StyleColor
}

/**
 * A style without CSS: names of tokens and theme colors, and numbers. It is
 * the source of the built-in styles, so every platform draws the same look;
 * `defineStyle` writes it as the CSS values in `StyleTokens`.
 *
 * Sizes are in pixels, tracking in multiples of the font size and shares from
 * 0 to 1. `StyleTokens` describes what each token does.
 */
export interface StyleDefinition {
  /* Typography */
  fontBody: StyleFont
  fontDisplay: StyleFont
  fontLabel: StyleFont
  fontMono: StyleFont
  displayWeight: number
  displayTracking: number
  displayTransform: 'none' | 'uppercase'
  labelWeight: number
  labelSize: FontSizeToken
  labelTransform: 'none' | 'uppercase'
  labelTracking: number

  /* Shape */
  radiusControl: RadiusToken
  radiusSurface: RadiusToken
  radiusCheck: RadiusToken
  radiusSwitch: RadiusToken

  /* Stroke */
  strokeWidth: number
  strokeColor: StyleColor
  strokeStrong: StyleColor
  solidStroke: StyleColor

  /* Surfaces & fields */
  surface: StyleColor
  surfaceBlur: BlurToken
  surfacePadding: SpacingToken
  fieldFill: StyleColor
  fieldBlur: BlurToken
  outlineFill: StyleColor
  outlineStrokeStrength: number
  outlineTint: number
  /** `null` leaves the button with a tint of its own color. */
  outlineFillHover: StyleColor | null
  /** `outline` draws the four sides, at least 1px wide; `underline` only the bottom. */
  fieldBorderWidth: 'outline' | 'underline'

  /* Eyebrow */
  eyebrowFont: StyleFont
  eyebrowWeight: number
  eyebrowTracking: number
  eyebrowColor: StyleColor

  /* Depth & interaction */
  shadowControl: StyleShadow
  shadowControlHover: StyleShadow
  shadowOutline: StyleShadow
  shadowSurface: StyleShadow
  press: { scale: number } | null
  hoverLift: StyleOffset | null
  hoverTrail: StyleHatch | null
  hoverTrailOffset: StyleOffset | null
  /** A ring of `focusRingColor` around a gap in the background color, in pixels. */
  focusRing: { gap: number; width: number }
  focusRingColor: StyleColor

  /* Density */
  controlHeightSm: number
  controlHeightMd: number
  controlHeightLg: number
  controlPaddingSm: SpacingToken
  controlPaddingMd: SpacingToken
  controlPaddingLg: SpacingToken
  controlText: FontSizeToken
}
