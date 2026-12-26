import type { StyleDefinition } from '../types'
import { defineStyle } from './defineStyle'
import { standardDefinition } from './standard'

/**
 * Soft — pillowy and friendly. Large radii, no strokes, diffuse depth.
 * Fields are separated by a muted fill instead of a border.
 */
export const softDefinition: StyleDefinition = {
  ...standardDefinition,

  displayWeight: 600,
  displayTracking: -0.02,

  radiusControl: 'full',
  radiusSurface: '3xl',
  radiusCheck: 'lg',

  strokeWidth: 0,
  strokeColor: 'transparent',
  strokeStrong: 'transparent',

  surfacePadding: 8,
  fieldFill: 'muted',
  outlineFill: 'muted',

  shadowControl: 'lg',
  shadowControlHover: 'xl',
  shadowSurface: 'xl',
  press: { scale: 0.95 },

  controlHeightMd: 44
}

export const softStyle = defineStyle('soft', softDefinition)
