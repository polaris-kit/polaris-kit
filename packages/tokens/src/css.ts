/**
 * Polaris UI
 * Design Tokens - CSS output
 *
 * Tokens are defined as numbers, names and lists, so any platform can read
 * them. These functions write them as CSS for the web.
 */

const remInPixels = 16

/** One layer of a shadow. Lengths are in pixels and default to 0. */
export interface ShadowLayer {
  x?: number
  y?: number
  blur?: number
  spread?: number
  /** `#RRGGBB`. */
  color: string
  /** From 0 to 1. */
  alpha: number
  inset?: boolean
}

/** Applies a function to every value of a scale. */
export function mapScale<Key extends string | number, Value>(
  scale: Readonly<Record<Key, Value>>,
  write: (value: Value) => string
) {
  return Object.fromEntries(
    Object.entries<Value>(scale).map(([key, value]) => [key, write(value)])
  ) as Record<Key, string>
}

/** Writes pixels as `rem`, so the size follows the user's root font size. */
export function toRem(pixels: number): string {
  return `${pixels / remInPixels}rem`
}

/** Writes a font stack, quoting the names with spaces. */
export function toFontFamily(families: readonly string[]): string {
  return families.map((family) => (family.includes(' ') ? `"${family}"` : family)).join(', ')
}

/** Writes layers as a `box-shadow`, or `none` when there are none. */
export function toBoxShadow(layers: readonly ShadowLayer[]): string {
  return layers.map(toShadowLayer).join(', ') || 'none'
}

function toShadowLayer({ x = 0, y = 0, blur = 0, spread = 0, color, alpha, inset }: ShadowLayer) {
  const lengths = [x, y, blur, ...(spread ? [spread] : [])].map((length) =>
    length === 0 ? '0' : `${length}px`
  )
  const channels = [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16))

  return `${inset ? 'inset ' : ''}${lengths.join(' ')} rgb(${channels.join(' ')} / ${alpha})`
}
