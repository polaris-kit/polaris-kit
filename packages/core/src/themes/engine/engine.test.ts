import { afterEach, describe, expect, expectTypeOf, it } from 'vitest'

import { accents } from '../accents'
import { createStyle, standardStyle, styles } from '../styles'
import { darkTheme, lightTheme, paperDarkTheme, paperLightTheme, themes } from '../themes'
import { applyAccent } from './applyAccent'
import { applyStyle } from './applyStyle'
import { applyTheme } from './applyTheme'
import { createTheme } from './createTheme'
import type { Theme } from '../types'

const root = () => document.documentElement
const cssVar = (name: string, el: HTMLElement = root()) => el.style.getPropertyValue(name)

afterEach(() => {
  root().removeAttribute('style')
  delete root().dataset.style
  delete root().dataset.accent
})

describe('styles', () => {
  const keys = new Set(Object.keys(standardStyle.tokens))

  it.each(Object.entries(styles))('%s defines every token', (name, style) => {
    expect(style.name).toBe(name)
    expect(new Set(Object.keys(style.tokens))).toEqual(keys)
    for (const value of Object.values(style.tokens)) expect(value).not.toBe('')
  })

  it('createStyle starts from standard and applies overrides', () => {
    const pixel = createStyle('pixel', { radiusControl: '0px' })

    expect(pixel.name).toBe('pixel')
    expect(pixel.tokens.radiusControl).toBe('0px')
    expect(pixel.tokens.strokeWidth).toBe(standardStyle.tokens.strokeWidth)
  })
})

describe('applyStyle', () => {
  it('writes --style-* variables and data-style on the root', () => {
    applyStyle(styles.brutal)

    expect(root().dataset.style).toBe('brutal')
    expect(cssVar('--style-radius-control')).toBe('var(--radius-none)')
    expect(cssVar('--style-hover-lift')).toBe('translate(-4px, -4px)')
    expect(cssVar('--style-field-border-width')).toBe('0 0 1px 0')
  })

  it('scopes to the element it is given', () => {
    const section = document.createElement('section')
    applyStyle(styles.block, section)

    expect(section.dataset.style).toBe('block')
    expect(cssVar('--style-display-transform', section)).toBe('uppercase')
    expect(cssVar('--style-display-transform')).toBe('')
  })

  it('rejects an invalid style', () => {
    expect(() => applyStyle(null as never)).toThrow('Invalid style')
  })
})

describe('themes', () => {
  const keys = new Set(Object.keys(lightTheme.colors))

  it.each([
    ['dark', darkTheme],
    ['paper light', paperLightTheme],
    ['paper dark', paperDarkTheme]
  ])('%s defines the same colors as light', (_, theme) => {
    expect(new Set(Object.keys(theme.colors))).toEqual(keys)
  })

  it.each([
    ['light', lightTheme, 'light'],
    ['dark', darkTheme, 'dark'],
    ['paperLight', paperLightTheme, 'light'],
    ['paperDark', paperDarkTheme, 'dark']
  ] as const)('themes.%s is the built-in theme, in %s mode', (name, theme, mode) => {
    expect(themes[name]).toBe(theme)
    expect(themes[name].mode).toBe(mode)
  })

  it('applyTheme writes --color-* variables', () => {
    applyTheme(paperLightTheme)

    expect(cssVar('--color-background')).toBe('#E8E7E0')
    expect(cssVar('--color-primary')).toBe('#415B16')
  })
})

describe('applyAccent', () => {
  it('overrides the theme primary after applyTheme', () => {
    applyTheme(lightTheme)
    applyAccent(accents.green, 'light')

    expect(root().dataset.accent).toBe('green')
    expect(cssVar('--color-primary')).toBe(accents.green.modes.light.primary)
    expect(cssVar('--color-background')).toBe(lightTheme.colors.background)
  })

  it.each(Object.values(accents))('$name defines light and dark', (accent) => {
    expect(new Set(Object.keys(accent.modes.light))).toEqual(
      new Set(Object.keys(accent.modes.dark))
    )
  })
})

describe('createTheme', () => {
  it('flattens a nested object into CSS variables', () => {
    expect(
      createTheme({ colors: { primary: '#B91C1C', surface: { raised: '#FFFFFF' } }, radius: 4 })
    ).toEqual({
      '--colors-primary': '#B91C1C',
      '--colors-surface-raised': '#FFFFFF',
      '--radius': '4'
    })
  })

  it('accepts objects typed with an interface', () => {
    interface BrandTheme {
      colors: { primary: string }
    }
    const brand: BrandTheme = { colors: { primary: '#B91C1C' } }

    expectTypeOf(createTheme).toBeCallableWith(brand)
  })
})

describe('Theme', () => {
  it('types keys beyond colors and mode as unknown', () => {
    expectTypeOf<Theme['typography']>().toBeUnknown()
  })
})
