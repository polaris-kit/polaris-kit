import { createStyle } from './createStyle'

/**
 * App — dense desktop chrome (e.g. the Licht launcher).
 * Compact controls, hairlines, no shadows, no press motion.
 */
export const appStyle = createStyle('app', {
  displayWeight: '600',
  displayTracking: '-0.01em',

  radiusControl: 'var(--radius-lg)',
  radiusSurface: 'var(--radius-xl)',

  surfacePadding: 'var(--space-4)',

  shadowControl: 'none',
  shadowControlHover: 'none',
  shadowSurface: 'none',
  press: 'none',

  controlHeightSm: '1.75rem',
  controlHeightMd: '2rem',
  controlHeightLg: '2.5rem',
  controlText: '0.8125rem',
  labelSize: '0.8125rem'
})
