import type { ComponentSpec } from './types'

export const inputSpec = {
  base: {
    field: {
      height: { style: 'controlHeightMd' },
      paddingX: 12,
      text: { style: 'controlText' },
      radius: { style: 'radiusControl' },
      fill: { style: 'fieldFill' },
      stroke: { style: 'strokeStrong' },
      foreground: 'foreground'
    },
    placeholder: { foreground: 'mutedForeground' },
    // The glow is a translucent ring in the color of the stroke.
    focus: { stroke: { style: 'focusRingColor' }, glow: 3, amount: 0.35 },
    disabled: { opacity: 0.5 }
  }
} as const satisfies ComponentSpec
