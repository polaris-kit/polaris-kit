/**
 * Style axis.
 *
 * A style controls shape, depth, stroke and display typography. It is
 * independent of the color theme (light/dark) and of the accent: any style
 * works in any theme with any accent.
 *
 * Components only read the `--style-*` CSS variables produced from these
 * tokens; they never check a style's name.
 */
export type StyleName = 'standard' | 'soft' | 'brutal' | 'glass' | 'block'

export interface StyleTokens {
  /* Typography */
  fontBody: string
  fontDisplay: string
  fontLabel: string
  /** Monospace family for tags and code-like labels. */
  fontMono: string
  displayWeight: string
  displayTracking: string
  displayTransform: string
  labelWeight: string
  /** Button label size (sm and md); fields use controlText. */
  labelSize: string
  labelTransform: string
  labelTracking: string

  /* Shape */
  radiusControl: string
  radiusSurface: string
  radiusCheck: string
  radiusSwitch: string

  /* Stroke */
  strokeWidth: string
  strokeColor: string
  strokeStrong: string
  solidStroke: string

  /* Surfaces & fields */
  surface: string
  surfaceBlur: string
  surfacePadding: string
  fieldFill: string
  fieldBlur: string
  outlineFill: string
  /** How much of the button color the outline border keeps (0% hides it). */
  outlineStrokeStrength: string
  /** How much of the button color the outline label keeps (0% = foreground). */
  outlineTint: string
  /** Outline button background on hover. */
  outlineFillHover: string

  /** Border widths of inputs and textareas (CSS `border-width`); `0 0 1px` draws only an underline. */
  fieldBorderWidth: string

  /* Eyebrow (small label above a heading) */
  eyebrowFont: string
  eyebrowWeight: string
  eyebrowTracking: string
  eyebrowColor: string

  /* Depth & interaction */
  shadowControl: string
  shadowControlHover: string
  shadowOutline: string
  shadowSurface: string
  press: string
  /** Transform applied to a button on hover and keyboard focus. */
  hoverLift: string
  /** Background of the trail left behind a lifted button (e.g. a hatch); `none` for no trail. */
  hoverTrail: string
  /** Where the trail sits while the button is lifted. */
  hoverTrailOffset: string
  focusRing: string
  focusRingColor: string

  /* Density */
  controlHeightSm: string
  controlHeightMd: string
  controlHeightLg: string
  /** Horizontal padding of buttons per size. */
  controlPaddingSm: string
  controlPaddingMd: string
  controlPaddingLg: string
  controlText: string
}

export interface Style {
  name: string
  tokens: StyleTokens
}
