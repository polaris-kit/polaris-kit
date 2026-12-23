import { describe, expect, expectTypeOf, it } from 'vitest'

import { accents } from '../accents'
import { createStyle, styles } from '../styles'
import { darkTheme, lightTheme, paperDarkTheme, paperLightTheme, themes } from '../themes'
import type { Accent, Theme, ThemeMode } from '../types'
import { applyAccent } from './applyAccent'
import { applyFoundationTokens } from './applyFoundationTokens'
import { applyStyle } from './applyStyle'
import { applyTheme } from './applyTheme'
import { getThemeCss, type ThemeCssOptions } from './getThemeCss'

/** Reads the declarations of every rule in a stylesheet, keyed by selector. */
function parseCss(css: string) {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(css)

  const rules = new Map<string, Record<string, string>>()
  for (const rule of Array.from(sheet.cssRules)) {
    if (!(rule instanceof CSSStyleRule)) continue
    const declarations: Record<string, string> = {}
    for (const name of Array.from(rule.style)) {
      declarations[name] = rule.style.getPropertyValue(name)
    }
    rules.set(rule.selectorText, declarations)
  }
  return rules
}

/** Reads every custom property set inline on an element. */
function inlineVariables(element: HTMLElement) {
  const variables: Record<string, string> = {}
  for (const name of Array.from(element.style)) {
    variables[name] = element.style.getPropertyValue(name)
  }
  return variables
}

describe('getThemeCss', () => {
  it('writes the same variables as the apply* functions', () => {
    const element = document.createElement('div')
    applyFoundationTokens(element)
    applyTheme(paperLightTheme, element)
    applyAccent(accents.olive, 'light', element)
    applyStyle(styles.brutal, element)

    const css = getThemeCss({
      theme: paperLightTheme,
      accent: accents.olive,
      mode: 'light',
      style: styles.brutal
    })

    expect(parseCss(css).get(':root')).toEqual(inlineVariables(element))
  })

  it.each(
    [lightTheme, darkTheme, paperLightTheme, paperDarkTheme].flatMap((theme) =>
      Object.values(styles).flatMap((style) =>
        Object.values(accents).flatMap((accent) =>
          (['light', 'dark'] as const).map((mode) => ({ theme, style, accent, mode }))
        )
      )
    )
  )('accepts every built-in value ($style.name, $accent.name, $mode)', (options) => {
    expect(() => getThemeCss(options)).not.toThrow()
  })

  it('accepts a selector with a child combinator', () => {
    const rules = parseCss(getThemeCss({ theme: lightTheme, selector: 'html > body' }))

    expect([...rules.keys()]).toEqual(['html > body'])
  })

  it('lets the accent replace the theme primary', () => {
    const variables = parseCss(
      getThemeCss({ theme: darkTheme, accent: accents.green, mode: 'dark' })
    ).get(':root')

    expect(variables?.['--color-primary']).toBe(accents.green.modes.dark.primary)
    expect(variables?.['--color-background']).toBe(darkTheme.colors.background)
  })

  it('writes the rule for the selector it is given', () => {
    const rules = parseCss(getThemeCss({ theme: lightTheme, selector: '[data-theme="light"]' }))

    expect([...rules.keys()]).toEqual(['[data-theme="light"]'])
  })

  it('leaves the foundation tokens out when asked', () => {
    const variables = parseCss(getThemeCss({ theme: lightTheme, foundation: false })).get(':root')

    expect(variables?.['--color-background']).toBe(lightTheme.colors.background)
    expect(Object.keys(variables ?? {}).some((name) => name.startsWith('--space-'))).toBe(false)
  })

  it('rejects a value that would end the rule', () => {
    const style = createStyle('broken', { radiusControl: '0px } body { display: none' })

    expect(() => getThemeCss({ theme: lightTheme, style })).toThrow(
      'Invalid CSS value for --style-radius-control'
    )
  })

  it('rejects a value that would close a <style> tag', () => {
    const style = createStyle('broken', { fontBody: 'serif</style><script>' })

    expect(() => getThemeCss({ theme: lightTheme, style })).toThrow(
      'Invalid CSS value for --style-font-body'
    )
  })

  it('rejects a selector that would end the rule', () => {
    expect(() => getThemeCss({ theme: lightTheme, selector: ':root {} body' })).toThrow(
      'Invalid selector'
    )
  })

  it('rejects an invalid theme', () => {
    expect(() => getThemeCss({ theme: null as never })).toThrow('Invalid theme')
  })

  it('takes the accent mode from the theme', () => {
    const variables = parseCss(getThemeCss({ theme: paperDarkTheme, accent: accents.olive })).get(
      ':root'
    )

    expect(variables?.['--color-primary']).toBe(accents.olive.modes.dark.primary)
  })

  it('lets an explicit mode win over the theme mode', () => {
    const variables = parseCss(
      getThemeCss({ theme: paperDarkTheme, accent: accents.olive, mode: 'light' })
    ).get(':root')

    expect(variables?.['--color-primary']).toBe(accents.olive.modes.light.primary)
  })

  it('rejects an accent when neither the theme nor the options give a mode', () => {
    const theme = { colors: { background: '#fff' } }

    const options = { theme, accent: accents.green } as unknown as ThemeCssOptions

    expect(() => getThemeCss(options)).toThrow('Invalid accent or mode')
  })

  it('requires a mode for an accent on a theme without one', () => {
    expectTypeOf<{ theme: Theme; accent: Accent }>().not.toExtend<ThemeCssOptions>()
    expectTypeOf<{ theme: Theme; accent: Accent; mode: ThemeMode }>().toExtend<ThemeCssOptions>()
    expectTypeOf<{ theme: typeof paperDarkTheme; accent: Accent }>().toExtend<ThemeCssOptions>()
    expectTypeOf<{
      theme: (typeof themes)['paperDark']
      accent: Accent
    }>().toExtend<ThemeCssOptions>()
  })
})
