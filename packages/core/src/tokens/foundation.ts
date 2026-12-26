import { blurPixels } from './blur/blur'
import { durationMilliseconds, easingCurves } from './motion/motion'
import { opacityValues } from './opacity/opacity'
import { radiusPixels } from './radius/radius'
import { shadowLayers } from './shadows/shadows'
import { spacingPixels } from './spacing/spacing'
import {
  fontFamilies,
  fontSizePixels,
  fontWeight,
  letterSpacingRatios,
  lineHeight
} from './typography/typography'

/**
 * The tokens without CSS, for platforms that don't read it. Lengths are in
 * pixels, durations in milliseconds and letter spacing in multiples of the
 * font size. `spacing`, `radius` and the other exports are these same values
 * written as CSS.
 */
export const foundation = {
  spacing: spacingPixels,
  radius: radiusPixels,
  shadow: shadowLayers,
  blur: blurPixels,
  opacity: opacityValues,
  duration: durationMilliseconds,
  easing: easingCurves,
  fontFamily: fontFamilies,
  fontSize: fontSizePixels,
  fontWeight,
  lineHeight,
  letterSpacing: letterSpacingRatios
} as const
