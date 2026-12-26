import { foundation, toBoxShadow } from '@polaris-kit/tokens'
import { describe, expect, it } from 'vitest'

import { foundationVariables } from './variables'

describe('foundation', () => {
  const variables = foundationVariables()

  it('holds numbers, with names only for font families', () => {
    const { fontFamily, ...numeric } = foundation

    expect(JSON.stringify(numeric)).not.toMatch(/:"(?!#)/u)
    for (const families of Object.values(fontFamily)) {
      for (const family of families) expect(family).toMatch(/^[\w -]+$/u)
    }
  })

  it.each([
    ['--space-4', '1rem'],
    ['--space-0.5', '0.125rem'],
    ['--radius-none', '0px'],
    ['--radius-md', '0.375rem'],
    ['--radius-full', '9999px'],
    ['--font-size-sm', '0.875rem'],
    ['--blur-xl', '16px'],
    ['--opacity-50', '0.5'],
    ['--duration-fast', '100ms'],
    ['--easing-linear', 'linear'],
    ['--easing-emphasized', 'cubic-bezier(0.2, 0.8, 0.2, 1)'],
    ['--letter-spacing-normal', '0'],
    ['--letter-spacing-tight', '-0.025em'],
    ['--font-family-mono', '"JetBrains Mono", "Fira Code", "Cascadia Code", monospace'],
    ['--shadow-none', 'none'],
    ['--shadow-lg', '0 10px 15px rgb(0 0 0 / 0.1), 0 4px 6px rgb(0 0 0 / 0.05)'],
    ['--shadow-inner', 'inset 0 2px 4px rgb(0 0 0 / 0.06)'],
    ['--shadow-focus', '0 0 0 3px rgb(59 130 246 / 0.45)']
  ])('writes %s as %s', (name, value) => {
    expect(variables[name]).toBe(value)
  })
})

describe('toBoxShadow', () => {
  it.each(['#3B82F6', '#3b82f6'])('writes the color %s as rgb', (color) => {
    expect(toBoxShadow([{ y: 1, color, alpha: 0.5 }])).toBe('0 1px 0 rgb(59 130 246 / 0.5)')
  })

  it('reads a color with three digits', () => {
    expect(toBoxShadow([{ y: 1, color: '#f0a', alpha: 0.5 }])).toBe('0 1px 0 rgb(255 0 170 / 0.5)')
  })

  it.each(['white', '#FFFFFF80', '#GGGGGG', 'rgb(0 0 0)'])('rejects the color %s', (color) => {
    expect(() => toBoxShadow([{ y: 1, color, alpha: 0.5 }])).toThrow(
      `Invalid shadow color: ${color}`
    )
  })
})
