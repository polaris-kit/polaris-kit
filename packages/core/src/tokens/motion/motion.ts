/**
 * Polaris UI
 * Design Tokens - Motion
 *
 * Defines animation timing and easing curves.
 * These values ensure consistent motion across all components.
 */

import { mapScale } from '../css'

/* ---------------------------------- */
/* Duration scale */
/* ---------------------------------- */

/** The scale in milliseconds. */
export const durationMilliseconds = {
  instant: 0,

  fast: 100,
  normal: 200,
  medium: 300,

  slow: 500,
  slower: 700,
  slowest: 1000
} as const

export const duration = /* @__PURE__ */ mapScale(durationMilliseconds, (time) => `${time}ms`)

/* ---------------------------------- */
/* Easing curves */
/* ---------------------------------- */

/** Control points of each cubic Bézier curve: x1, y1, x2, y2. */
export const easingCurves = {
  linear: [0, 0, 1, 1],

  // Standard material-like motion
  standard: [0.2, 0, 0, 1],

  // Accelerate out (exit animations)
  accelerate: [0.3, 0, 1, 1],

  // Decelerate in (enter animations)
  decelerate: [0, 0, 0.2, 1],

  // Emphasized motion (modern UI feel)
  emphasized: [0.2, 0.8, 0.2, 1]
} as const

export const easing = {
  .../* @__PURE__ */ mapScale(easingCurves, (points) => `cubic-bezier(${points.join(', ')})`),
  linear: 'linear'
}

/* ---------------------------------- */
/* Semantic motion presets */
/* ---------------------------------- */

export const motion = {
  duration,
  easing
} as const

export type DurationToken = keyof typeof duration
export type EasingToken = keyof typeof easing
