import type { lightTheme, StyleTokens } from '@polaris-kit/themes'

type ColorName = keyof typeof lightTheme.colors

/** A token of the active style whose name matches a pattern. */
interface StyleRef<Pattern extends string> {
  style: Extract<keyof StyleTokens, Pattern>
}

/** Pixels, or a size set by the active style. */
export type SpecLength =
  | number
  | StyleRef<`controlHeight${string}` | `controlPadding${string}` | 'controlText' | 'labelSize'>

/** A theme color, some of it mixed over another, or a color set by the active style. */
export type SpecColor =
  | ColorName
  | {
      color: ColorName
      /** From 0 to 1. */
      amount: number
      over: ColorName
    }
  | StyleRef<`stroke${'Color' | 'Strong'}` | 'fieldFill' | 'focusRingColor'>

export interface SpecProperties {
  /* Sizes */
  width?: SpecLength
  height?: SpecLength
  /** Width and height of a square part. */
  size?: SpecLength
  gap?: SpecLength
  /** Space at the left and right of the content. */
  paddingX?: SpecLength
  /** Font size. */
  text?: SpecLength
  /** Distance a part moves when its state changes. */
  travel?: SpecLength
  /** Distance to the edge of the part around it, in pixels. */
  inset?: number
  /** Width of a translucent ring around the part, in pixels. */
  glow?: number
  radius?: StyleRef<`radius${string}`>

  /* Colors */
  fill?: SpecColor
  fillHover?: SpecColor
  stroke?: SpecColor
  /** Text and icons. */
  foreground?: SpecColor
  /** Text and icons over a surface that isn't filled with `fill`. */
  tint?: SpecColor

  /* From 0 to 1 */
  opacity?: number
  /** How much of a color is left in a translucent version of it. */
  amount?: number
}

/**
 * How a component looks, without CSS: sizes in pixels, names of theme colors
 * and tokens of the active style. Layout, behavior and how the parts are drawn
 * belong to each platform.
 */
export interface ComponentSpec {
  /** The parts of the component and its states, such as `thumb` and `thumbChecked`. */
  base: Record<string, SpecProperties>
  /** What each option of a prop changes, such as `size.sm`. */
  variants?: Record<string, Record<string, SpecProperties>>
}
