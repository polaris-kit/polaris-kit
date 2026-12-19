import { createStyle } from './createStyle'

/**
 * Soft — pillowy and friendly. Large radii, no strokes, diffuse depth.
 * Fields are separated by a muted fill instead of a border.
 */
export const softStyle = createStyle('soft', {
  displayWeight: '600',
  displayTracking: '-0.02em',

  radiusControl: 'var(--radius-full)',
  radiusSurface: 'var(--radius-3xl)',
  radiusCheck: 'var(--radius-lg)',

  strokeWidth: '0px',
  strokeColor: 'transparent',
  strokeStrong: 'transparent',

  surfacePadding: 'var(--space-8)',
  fieldFill: 'var(--color-muted)',
  outlineFill: 'var(--color-muted)',

  shadowControl: 'var(--shadow-lg)',
  shadowControlHover: 'var(--shadow-xl)',
  shadowSurface: 'var(--shadow-xl)',
  press: 'scale(0.95)',

  controlHeightMd: '2.75rem'
})
