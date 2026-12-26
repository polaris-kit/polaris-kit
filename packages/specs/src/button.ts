import type { ComponentSpec } from './types'

export const buttonSpec = {
  base: {
    box: { gap: 8, radius: { style: 'radiusControl' } },
    // Fill of outline and ghost: the button's own color, translucent.
    hover: { amount: 0.15 },
    disabled: { opacity: 0.5 }
  },
  variants: {
    size: {
      sm: {
        height: { style: 'controlHeightSm' },
        paddingX: { style: 'controlPaddingSm' },
        text: { style: 'labelSize' }
      },
      md: {
        height: { style: 'controlHeightMd' },
        paddingX: { style: 'controlPaddingMd' },
        text: { style: 'labelSize' }
      },
      lg: {
        height: { style: 'controlHeightLg' },
        paddingX: { style: 'controlPaddingLg' },
        text: 16
      }
    },
    /*
     * `fill`, `fillHover` and `foreground` paint the solid variant. `stroke` is
     * the border of outline, and `tint` the text of outline and ghost: it
     * differs from the stroke only when the fill is too light to read as text,
     * as with secondary.
     */
    color: {
      primary: {
        fill: 'primary',
        fillHover: 'primaryHover',
        foreground: 'primaryForeground',
        stroke: 'primary',
        tint: 'primary'
      },
      secondary: {
        fill: 'secondary',
        fillHover: 'secondaryHover',
        foreground: 'secondaryForeground',
        stroke: 'borderHover',
        tint: 'secondaryForeground'
      },
      neutral: {
        fill: 'foreground',
        fillHover: { color: 'foreground', amount: 0.85, over: 'background' },
        foreground: 'background',
        stroke: 'foreground',
        tint: 'foreground'
      },
      success: {
        fill: 'success',
        fillHover: 'successHover',
        foreground: 'successForeground',
        stroke: 'success',
        tint: 'success'
      },
      warning: {
        fill: 'warning',
        fillHover: 'warningHover',
        foreground: 'warningForeground',
        stroke: 'warning',
        tint: 'warning'
      },
      danger: {
        fill: 'danger',
        fillHover: 'dangerHover',
        foreground: 'dangerForeground',
        stroke: 'danger',
        tint: 'danger'
      }
    }
  }
} as const satisfies ComponentSpec
