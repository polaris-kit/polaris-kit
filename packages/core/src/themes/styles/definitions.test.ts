import { describe, expect, it } from 'vitest'

import { foundationVariables, styleVariables, themeVariables } from '../internal/variables'
import { lightTheme } from '../themes'
import { blockDefinition } from './block'
import { brutalDefinition } from './brutal'
import { defineStyle } from './defineStyle'
import { glassDefinition } from './glass'
import { softDefinition } from './soft'
import { standardDefinition } from './standard'
import { styles } from './index'

const definitions = {
  standard: standardDefinition,
  soft: softDefinition,
  brutal: brutalDefinition,
  glass: glassDefinition,
  block: blockDefinition
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]

  return typeof value === 'object' && value !== null ? Object.values(value).flatMap(strings) : []
}

describe('built-in style definitions', () => {
  it.each(Object.entries(definitions))('%s holds names and numbers, no CSS', (_, definition) => {
    for (const value of strings(definition)) expect(value).toMatch(/^#[\da-f]{6}$|^[\da-z ]+$/iu)
  })

  it.each(Object.entries(definitions))(
    '%s is the source of the built-in style',
    (name, definition) => {
      expect(styles[name as keyof typeof definitions]).toEqual(defineStyle(name, definition))
    }
  )

  it.each(Object.values(styles))('$name only refers to variables that exist', (style) => {
    const variables = {
      ...foundationVariables(),
      ...themeVariables(lightTheme),
      ...styleVariables(style)
    }

    for (const value of Object.values(style.tokens)) {
      for (const [, name] of value.matchAll(/var\(([^,)]+)/gu)) {
        expect(variables).toHaveProperty([name.replaceAll('\\', '')])
      }
    }
  })
})

function css(overrides: Partial<typeof standardDefinition>) {
  return defineStyle('custom', { ...standardDefinition, ...overrides }).tokens
}

describe('defineStyle', () => {
  it('writes token names as variables', () => {
    const tokens = css({ surface: 'mutedForeground', radiusControl: '2xl', surfacePadding: 8 })

    expect(tokens.surface).toBe('var(--color-muted-foreground)')
    expect(tokens.radiusControl).toBe('var(--radius-2xl)')
    expect(tokens.surfacePadding).toBe('var(--space-8)')
  })

  it('escapes the dot of a fractional spacing token', () => {
    expect(css({ controlPaddingSm: 2.5 }).controlPaddingSm).toBe(String.raw`var(--space-2\.5)`)
  })

  it('writes mixed colors, over transparent unless told otherwise', () => {
    const tokens = css({
      strokeColor: { color: 'foreground', amount: 0.14 },
      outlineFillHover: { color: 'foreground', amount: 0.08, over: 'muted' }
    })

    expect(tokens.strokeColor).toBe('color-mix(in srgb, var(--color-foreground) 14%, transparent)')
    expect(tokens.outlineFillHover).toBe(
      'color-mix(in srgb, var(--color-foreground) 8%, var(--color-muted))'
    )
  })

  it('writes percentages without floating point noise', () => {
    expect(css({ outlineTint: 0.07 }).outlineTint).toBe('7%')
    expect(css({ outlineTint: 0.29 }).outlineTint).toBe('29%')
  })

  it('writes sizes in rem and strokes in px', () => {
    const tokens = css({ controlHeightMd: 44, strokeWidth: 2 })

    expect(tokens.controlHeightMd).toBe('2.75rem')
    expect(tokens.strokeWidth).toBe('2px')
  })

  it('writes font families before their fallback, quoted when needed', () => {
    const tokens = css({
      fontBody: { fallback: 'sans' },
      fontMono: { families: ['IBM Plex Mono', 'Menlo'], fallback: 'mono' }
    })

    expect(tokens.fontBody).toBe('var(--font-family-sans)')
    expect(tokens.fontMono).toBe('"IBM Plex Mono", Menlo, var(--font-family-mono)')
  })

  it('writes shadows from a token or from layers', () => {
    const tokens = css({
      shadowControl: 'lg',
      shadowSurface: 'none',
      shadowOutline: [{ y: 10, blur: 25, spread: -5, color: '#000000', alpha: 0.25 }]
    })

    expect(tokens.shadowControl).toBe('var(--shadow-lg)')
    expect(tokens.shadowSurface).toBe('none')
    expect(tokens.shadowOutline).toBe('0 10px 25px -5px rgb(0 0 0 / 0.25)')
  })

  it('writes the interaction of a button', () => {
    const tokens = css({
      press: { scale: 0.95 },
      hoverLift: { x: -4, y: 0 },
      hoverTrail: { color: 'primary', angle: 45, lineWidth: 2, gap: 6, background: 'card' }
    })

    expect(tokens.press).toBe('scale(0.95)')
    expect(tokens.hoverLift).toBe('translate(-4px, 0)')
    expect(tokens.hoverTrail).toBe(
      'repeating-linear-gradient(45deg, var(--color-primary) 0 2px, transparent 2px 8px), var(--color-card)'
    )
    expect(css({ press: null, hoverTrail: null })).toMatchObject({
      press: 'none',
      hoverTrail: 'none'
    })
  })
})
