import type { ComponentSpec } from './types'

export const switchSpec = {
  base: {
    track: {
      width: 44,
      height: 24,
      radius: { style: 'radiusSwitch' },
      fill: 'muted',
      stroke: { style: 'strokeStrong' }
    },
    trackChecked: { fill: 'primary', stroke: 'primary' },
    thumb: {
      size: 19.2,
      inset: 2,
      travel: 20,
      radius: { style: 'radiusSwitch' },
      fill: 'foreground'
    },
    thumbChecked: { fill: 'primaryForeground' },
    disabled: { opacity: 0.5 }
  }
} as const satisfies ComponentSpec
