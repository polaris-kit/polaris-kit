import { toBoxShadow, toFontFamily, toRem } from '@polaris-kit/tokens'

import { escapeName } from '../internal/utils/escapeName'
import { toKebabCase } from '../internal/utils/toKebabCase'
import type {
  Style,
  StyleColor,
  StyleDefinition,
  StyleFont,
  StyleHatch,
  StyleOffset,
  StyleShadow,
  StyleTokens
} from '../types'

function variable(group: string) {
  return (token: string | number) => `var(${escapeName(`--${group}-${token}`)})`
}

const radius = variable('radius')
const space = variable('space')
const fontSize = variable('font-size')

function pixels(value: number) {
  return `${value}px`
}

function tracking(value: number) {
  return `${value}em`
}

/** Rounds because `0.07 * 100` is `7.000000000000001`. */
function percentage(share: number) {
  return `${Number((share * 100).toFixed(2))}%`
}

function font({ families = [], fallback }: StyleFont) {
  return [
    ...(families.length > 0 ? [toFontFamily(families)] : []),
    `var(--font-family-${fallback})`
  ].join(', ')
}

function color(value: StyleColor): string {
  if (value === 'transparent') return value
  if (typeof value === 'string') return `var(--color-${toKebabCase(value)})`

  const { color: name, amount, over = 'transparent' } = value

  return `color-mix(in srgb, ${color(name)} ${percentage(amount)}, ${color(over)})`
}

function blur(value: StyleDefinition['surfaceBlur']) {
  return value === 'none' ? '0px' : `var(--blur-${value})`
}

function shadow(value: StyleShadow) {
  if (typeof value !== 'string') return toBoxShadow(value)

  return value === 'none' ? value : `var(--shadow-${value})`
}

function offset(value: StyleOffset | null) {
  if (!value) return 'none'

  const [x, y] = [value.x, value.y].map((length) => (length === 0 ? '0' : pixels(length)))

  return `translate(${x}, ${y})`
}

function hatch(value: StyleHatch | null) {
  if (!value) return 'none'

  const { angle, lineWidth, gap } = value
  const drawn = `${color(value.color)} 0 ${pixels(lineWidth)}`
  const empty = `transparent ${pixels(lineWidth)} ${pixels(lineWidth + gap)}`

  return `repeating-linear-gradient(${angle}deg, ${drawn}, ${empty}), ${color(value.background)}`
}

/** How to write each token as CSS. */
const writers: { [Token in keyof StyleTokens]: (value: StyleDefinition[Token]) => string } = {
  fontBody: font,
  fontDisplay: font,
  fontLabel: font,
  fontMono: font,
  displayWeight: String,
  displayTracking: tracking,
  displayTransform: String,
  labelWeight: String,
  labelSize: fontSize,
  labelTransform: String,
  labelTracking: tracking,

  radiusControl: radius,
  radiusSurface: radius,
  radiusCheck: radius,
  radiusSwitch: radius,

  strokeWidth: pixels,
  strokeColor: color,
  strokeStrong: color,
  solidStroke: color,

  surface: color,
  surfaceBlur: blur,
  surfacePadding: space,
  fieldFill: color,
  fieldBlur: blur,
  fieldBorderWidth: (value) =>
    value === 'underline' ? '0 0 1px 0' : 'max(var(--style-stroke-width), 1px)',
  eyebrowFont: font,
  eyebrowWeight: String,
  eyebrowTracking: tracking,
  eyebrowColor: color,
  outlineFill: color,
  outlineStrokeStrength: percentage,
  outlineTint: percentage,
  // `initial` leaves the variable unset, so the button keeps its own tint of its color.
  outlineFillHover: (value) => (value === null ? 'initial' : color(value)),

  shadowControl: shadow,
  shadowControlHover: shadow,
  shadowOutline: shadow,
  shadowSurface: shadow,
  press: (value) => (value ? `scale(${value.scale})` : 'none'),
  hoverLift: offset,
  hoverTrail: hatch,
  hoverTrailOffset: offset,
  focusRing: ({ gap, width }) =>
    `0 0 0 ${pixels(gap)} var(--color-background), 0 0 0 ${pixels(gap + width)} var(--style-focus-ring-color)`,
  focusRingColor: color,

  controlHeightSm: toRem,
  controlHeightMd: toRem,
  controlHeightLg: toRem,
  controlPaddingSm: space,
  controlPaddingMd: space,
  controlPaddingLg: space,
  controlText: fontSize
}

function write<Token extends keyof StyleTokens>(token: Token, definition: StyleDefinition) {
  return writers[token](definition[token])
}

/** Creates a style from a definition, writing its tokens as CSS. */
export function defineStyle(name: string, definition: StyleDefinition): Style {
  const tokens = Object.keys(writers) as (keyof StyleTokens)[]

  return {
    name,
    tokens: Object.fromEntries(
      tokens.map((token) => [token, write(token, definition)])
    ) as unknown as StyleTokens
  }
}
