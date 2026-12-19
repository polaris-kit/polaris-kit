import { createStyle } from './createStyle'

/**
 * Block — heavy, square streetwear-store type (Softness). Geist black
 * uppercase headlines, small bold uppercase control labels, square
 * corners, hairline fields and one soft drop shadow under solid buttons.
 * Pairs with the ink accent. Load Geist in your app.
 */
export const blockStyle = createStyle('block', {
  fontBody: 'Geist, var(--font-family-sans)',
  fontDisplay: 'Geist, var(--font-family-sans)',
  fontLabel: 'Geist, var(--font-family-sans)',
  displayWeight: '900',
  displayTracking: '-0.05em',
  displayTransform: 'uppercase',
  labelWeight: '700',
  labelTransform: 'uppercase',
  labelTracking: '0.1em',

  radiusControl: 'var(--radius-none)',
  radiusSurface: 'var(--radius-none)',
  radiusCheck: 'var(--radius-none)',
  radiusSwitch: 'var(--radius-none)',

  shadowControl: '0 10px 25px -5px rgb(0 0 0 / 0.25)',
  shadowControlHover: '0 14px 30px -6px rgb(0 0 0 / 0.3)',
  shadowSurface: 'none',
  press: 'scale(0.98)',

  controlHeightMd: '2.75rem',
  controlPaddingSm: 'var(--space-5)',
  controlPaddingMd: 'var(--space-6)',
  controlPaddingLg: 'var(--space-8)',
  labelSize: 'var(--font-size-xs)',
  fontMono: '"Geist Mono", var(--font-family-mono)',
  eyebrowFont: 'Geist, var(--font-family-sans)',
  eyebrowWeight: '700',
  eyebrowTracking: '0.1em'
})
