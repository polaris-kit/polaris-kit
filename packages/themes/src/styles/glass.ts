import { createStyle } from './createStyle'

/**
 * Glass — translucent layers. Only use it over something with color
 * (an image, brand shapes); on a flat background it reads as a weaker
 * standard. Values mix with theme colors, so it works in light and dark.
 */
export const glassStyle = createStyle('glass', {
  radiusControl: 'var(--radius-xl)',
  radiusSurface: 'var(--radius-2xl)',

  strokeColor: 'color-mix(in srgb, var(--color-foreground) 14%, transparent)',
  strokeStrong: 'color-mix(in srgb, var(--color-foreground) 24%, transparent)',

  surface: 'color-mix(in srgb, var(--color-card) 70%, transparent)',
  surfaceBlur: 'var(--blur-xl)',
  fieldFill: 'color-mix(in srgb, var(--color-background) 45%, transparent)',
  fieldBlur: 'var(--blur-md)',
  outlineFill: 'color-mix(in srgb, var(--color-card) 55%, transparent)',

  shadowSurface: 'var(--shadow-xl)'
})
