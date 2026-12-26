import type { StyleDefinition } from '../types'
import { defineStyle } from './defineStyle'
import { standardDefinition } from './standard'

/**
 * Glass — translucent layers. Only use it over something with color
 * (an image, brand shapes); on a flat background it reads as a weaker
 * standard. Values mix with theme colors, so it works in light and dark.
 */
export const glassDefinition: StyleDefinition = {
  ...standardDefinition,

  radiusControl: 'xl',
  radiusSurface: '2xl',

  strokeColor: { color: 'foreground', amount: 0.14 },
  strokeStrong: { color: 'foreground', amount: 0.24 },

  surface: { color: 'card', amount: 0.7 },
  surfaceBlur: 'xl',
  fieldFill: { color: 'background', amount: 0.45 },
  fieldBlur: 'md',
  outlineFill: { color: 'card', amount: 0.55 },

  shadowSurface: 'xl'
}

export const glassStyle = defineStyle('glass', glassDefinition)
