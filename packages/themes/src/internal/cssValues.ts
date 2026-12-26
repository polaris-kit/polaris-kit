/**
 * Readers for the CSS values used in themes and styles. They cover the syntax
 * the style tokens use, not all of CSS, and throw on anything else, so a value
 * that has no equivalent outside the browser never goes unnoticed.
 */

export interface ResolvedShadow {
  x: number
  y: number
  blur: number
  spread: number
  color: string
  inset: boolean
}

export interface ResolvedTransform {
  x: number
  y: number
  scale: number
}

/** Diagonal lines over a background, left behind a lifted button. */
export interface ResolvedHatch {
  /** Angle of the gradient, in degrees. */
  angle: number
  color: string
  lineWidth: number
  /** Space between two lines. */
  gap: number
  background: string
}

export interface ResolvedSides {
  top: number
  right: number
  bottom: number
  left: number
}

/** Channels from 0 to 1. */
interface Rgba {
  r: number
  g: number
  b: number
  a: number
}

const remInPixels = 16

function unsupported(value: string): never {
  throw new Error(`unsupported value: ${value}`)
}

/** Splits on a separator, except inside parentheses and quotes. */
function split(value: string, separator: ',' | ' '): string[] {
  const parts: string[] = []
  let depth = 0
  let quoted = false
  let part = ''

  for (const char of value) {
    if (char === '"') quoted = !quoted
    if (char === '(') depth += 1
    if (char === ')') depth -= 1

    if (char === separator && depth === 0 && !quoted) {
      parts.push(part.trim())
      part = ''
    } else {
      part += char
    }
  }

  return [...parts, part.trim()].filter(Boolean)
}

/** The arguments of a call to `name`, or `undefined` if the value isn't one. */
function callArguments(value: string, name: string): string | undefined {
  return value.startsWith(`${name}(`) && value.endsWith(')')
    ? value.slice(name.length + 1, -1)
    : undefined
}

function toRgba(value: string): Rgba {
  if (value === 'transparent') return { r: 0, g: 0, b: 0, a: 0 }

  const hex = /^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/iu.exec(value)?.[0].slice(1)

  if (hex) {
    const digits = hex.length === 3 ? hex.replaceAll(/./gu, '$&$&') : hex
    const channel = (index: number) => Number.parseInt(digits.slice(index, index + 2), 16) / 255

    return { r: channel(0), g: channel(2), b: channel(4), a: digits.length === 8 ? channel(6) : 1 }
  }

  const rgb = /^rgb\((\d+) (\d+) (\d+)(?: \/ (\d*\.?\d+))?\)$/u.exec(value)

  if (rgb) {
    const [r, g, b] = rgb.slice(1, 4).map((channel) => Number(channel) / 255)

    return { r, g, b, a: Number(rgb[4] ?? 1) }
  }

  const mix = callArguments(value, 'color-mix')

  return mix === undefined ? unsupported(value) : mixColors(mix)
}

/** `in srgb, <color> <percentage>, <color>`, mixed with premultiplied alpha as in CSS. */
function mixColors(mix: string): Rgba {
  const [space, first = '', second = '', ...rest] = split(mix, ',')
  const [color = '', percentage = '', ...extra] = split(first, ' ')

  if (space !== 'in srgb' || rest.length > 0 || extra.length > 0) unsupported(`color-mix(${mix})`)

  const share = toShare(percentage)
  const from = toRgba(color)
  const to = toRgba(second)
  const a = from.a * share + to.a * (1 - share)
  const channel = (key: 'r' | 'g' | 'b') =>
    a === 0 ? 0 : (from[key] * from.a * share + to[key] * to.a * (1 - share)) / a

  return { r: channel('r'), g: channel('g'), b: channel('b'), a }
}

/** `#RRGGBBAA`. */
export function toColor(value: string): string {
  const { r, g, b, a } = toRgba(value)

  return `#${[r, g, b, a]
    .map((channel) =>
      Math.round(channel * 255)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')
    .toUpperCase()}`
}

/** A color, or `null` for `initial`, which leaves the choice to the component. */
export function toOptionalColor(value: string): string | null {
  return value === 'initial' ? null : toColor(value)
}

/** Pixels. */
export function toLength(value: string): number {
  const max = callArguments(value, 'max')
  if (max !== undefined) return Math.max(...split(max, ',').map(toLength))
  if (value === '0') return 0

  const length = /^(-?\d*\.?\d+)(px|rem)$/u.exec(value)
  if (!length) return unsupported(value)

  return Number(length[1]) * (length[2] === 'rem' ? remInPixels : 1)
}

/** One to four lengths, in the order of CSS `border-width`. */
export function toSides(value: string): ResolvedSides {
  const [top, right = top, bottom = top, left = right, ...rest] = split(value, ' ').map(toLength)

  return top === undefined || rest.length > 0 ? unsupported(value) : { top, right, bottom, left }
}

/** From 0 to 1. */
export function toShare(value: string): number {
  const percentage = /^(\d*\.?\d+)%$/u.exec(value)

  return percentage ? Number(percentage[1]) / 100 : unsupported(value)
}

/** A multiple of the font size. */
export function toTracking(value: string): number {
  if (value === '0') return 0

  const tracking = /^(-?\d*\.?\d+)em$/u.exec(value)

  return tracking ? Number(tracking[1]) : unsupported(value)
}

export function toWeight(value: string): number {
  return /^\d+$/u.test(value) ? Number(value) : unsupported(value)
}

export function toTextTransform(value: string): 'none' | 'uppercase' {
  return value === 'none' || value === 'uppercase' ? value : unsupported(value)
}

/** Family names in order of preference. */
export function toFontFamily(value: string): string[] {
  return split(value, ',').map((family) => family.replaceAll('"', ''))
}

/** Layers from front to back, empty for `none`. */
export function toShadows(value: string): ResolvedShadow[] {
  if (value === 'none') return []

  return split(value, ',').map((layer) => {
    const parts = split(layer, ' ')
    const inset = parts[0] === 'inset'
    const values = inset ? parts.slice(1) : parts
    const [x, y, blur = 0, spread = 0] = values.slice(0, -1).map(toLength)

    if (x === undefined || y === undefined || values.length > 5) return unsupported(layer)

    return { x, y, blur, spread, color: toColor(values.at(-1) ?? ''), inset }
  })
}

/** `none`, `scale(n)` or `translate(x, y)`. */
export function toTransform(value: string): ResolvedTransform {
  if (value === 'none') return { x: 0, y: 0, scale: 1 }

  const scale = /^scale\((\d*\.?\d+)\)$/u.exec(value)
  if (scale) return { x: 0, y: 0, scale: Number(scale[1]) }

  const translate = callArguments(value, 'translate')
  const [x, y, ...rest] = split(translate ?? '', ',').map(toLength)

  return x === undefined || y === undefined || rest.length > 0
    ? unsupported(value)
    : { x, y, scale: 1 }
}

/** `none`, or a `repeating-linear-gradient` of thin lines over a color. */
export function toHatch(value: string): ResolvedHatch | null {
  if (value === 'none') return null

  const [gradient = '', background = '', ...layers] = split(value, ',')
  const [angle = '', line = '', space = '', ...stops] = split(
    callArguments(gradient, 'repeating-linear-gradient') ?? '',
    ','
  )
  const degrees = /^(-?\d*\.?\d+)deg$/u.exec(angle)
  const [color = '', lineStart, lineEnd] = split(line, ' ')
  const [gapColor, gapStart, gapEnd] = split(space, ' ')

  if (
    !degrees ||
    lineStart !== '0' ||
    lineEnd === undefined ||
    gapColor !== 'transparent' ||
    gapStart !== lineEnd ||
    gapEnd === undefined ||
    layers.length > 0 ||
    stops.length > 0
  ) {
    return unsupported(value)
  }

  const lineWidth = toLength(lineEnd)

  return {
    angle: Number(degrees[1]),
    color: toColor(color),
    lineWidth,
    gap: toLength(gapEnd) - lineWidth,
    background: toColor(background)
  }
}
