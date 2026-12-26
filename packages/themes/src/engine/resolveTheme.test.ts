import { describe, expect, expectTypeOf, it } from 'vitest'

import {
  accents,
  createStyle,
  resolveTheme,
  styles,
  themes,
  type ResolvedShadow,
  type StyleName,
  type StyleTokens
} from '../index'

const { light, dark, paperLight } = themes

function fieldBorder(style: StyleName) {
  return resolveTheme({ theme: light, style: styles[style] }).style.fieldBorderWidth
}

function resolveCustom(tokens: Partial<StyleTokens>) {
  return resolveTheme({ theme: light, style: createStyle('custom', tokens) }).style
}

describe('resolveTheme', () => {
  it('resolves every built-in theme, style and accent to values without CSS', () => {
    for (const theme of Object.values(themes)) {
      for (const style of Object.values(styles)) {
        for (const accent of Object.values(accents)) {
          const resolved = resolveTheme({ theme, style, accent })

          expect(JSON.stringify(resolved)).not.toMatch(/var\(|color-mix|gradient|\drem|\dpx/u)
          expect(Object.keys(resolved.style)).toEqual(Object.keys(style.tokens))

          for (const color of Object.values(resolved.colors)) {
            expect(color).toMatch(/^#[\dA-F]{8}$/u)
          }
        }
      }
    }
  })

  it('uses the standard style when none is given', () => {
    expect(resolveTheme({ theme: light })).toEqual(
      resolveTheme({ theme: light, style: styles.standard })
    )
  })

  it('returns the colors of the theme with the accent in its mode', () => {
    const { mode, colors } = resolveTheme({ theme: dark, accent: accents.olive })

    expect(mode).toBe('dark')
    expect(colors.background).toBe(`${dark.colors.background}FF`)
    expect(colors.primary).toBe(`${accents.olive.modes.dark.primary.toUpperCase()}FF`)
  })

  it('converts lengths to pixels and keeps tracking in em', () => {
    const { style } = resolveTheme({ theme: light })

    expect(style.controlHeightMd).toBe(40)
    expect(style.radiusControl).toBe(6)
    expect(style.labelSize).toBe(14)
    expect(style.displayTracking).toBe(-0.025)
    expect(style.displayWeight).toBe(700)
    expect(style.fontMono).toEqual(['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'])
  })

  it('resolves border widths per side', () => {
    expect(fieldBorder('brutal')).toEqual({ top: 0, right: 0, bottom: 1, left: 0 })
    // `max(var(--style-stroke-width), 1px)`, with a stroke of 0px.
    expect(fieldBorder('soft')).toEqual({ top: 1, right: 1, bottom: 1, left: 1 })
  })

  it('mixes colors as color-mix does', () => {
    const { style } = resolveTheme({
      theme: {
        mode: 'light',
        colors: { ...light.colors, foreground: '#000000', muted: '#FFFFFF' }
      },
      style: styles.brutal
    })

    // 15% of the foreground and the rest transparent keeps the color and lowers its alpha.
    expect(style.strokeColor).toBe('#00000026')
    // 8% black over 92% white.
    expect(style.outlineFillHover).toBe('#EBEBEBFF')
  })

  it('returns null for an outline hover fill the style leaves to the button', () => {
    expect(resolveTheme({ theme: light }).style.outlineFillHover).toBeNull()
  })

  it('resolves shadows to layers', () => {
    const { style } = resolveTheme({ theme: light, style: styles.block })

    expect(style.shadowControl).toEqual([
      { x: 0, y: 10, blur: 25, spread: -5, color: '#00000040', inset: false }
    ])
    expect(style.shadowSurface).toEqual([])
    expect(resolveTheme({ theme: light }).style.shadowControl).toHaveLength(2)
    expectTypeOf(style.shadowControl).toEqualTypeOf<ResolvedShadow[]>()
  })

  it('resolves the focus ring with the primary color of the accent', () => {
    const { colors, style } = resolveTheme({ theme: paperLight, accent: accents.olive })

    expect(style.focusRing).toEqual([
      { x: 0, y: 0, blur: 0, spread: 2, color: colors.background, inset: false },
      { x: 0, y: 0, blur: 0, spread: 4, color: colors.primary, inset: false }
    ])
  })

  it('resolves the interaction of a button', () => {
    const brutal = resolveTheme({ theme: paperLight, style: styles.brutal })

    expect(resolveTheme({ theme: light }).style.press).toEqual({ x: 0, y: 0, scale: 0.97 })
    expect(brutal.style.press).toEqual({ x: 0, y: 0, scale: 1 })
    expect(brutal.style.hoverLift).toEqual({ x: -4, y: -4, scale: 1 })
    expect(brutal.style.hoverTrail).toEqual({
      angle: 135,
      color: brutal.colors.primary,
      lineWidth: 1,
      gap: 3,
      background: brutal.colors.background
    })
    expect(resolveTheme({ theme: light }).style.hoverTrail).toBeNull()
  })

  it('reads the foundation tokens a custom style refers to', () => {
    const style = resolveCustom({
      labelTracking: 'var(--letter-spacing-normal)',
      radiusControl: 'var(--space-0.5)'
    })

    expect(style.labelTracking).toBe(0)
    expect(style.radiusControl).toBe(2)
  })

  it('names the token whose value it cannot resolve', () => {
    expect(() => resolveCustom({ surface: 'url(paper.png)' })).toThrow(
      /surface.*url\(paper\.png\)/u
    )
    expect(() => resolveCustom({ radiusControl: '50%' })).toThrow(/radiusControl.*50%/u)
    expect(() => resolveCustom({ strokeColor: 'var(--brand)' })).toThrow(/strokeColor.*--brand/u)
    expect(() => resolveCustom({ surface: 'var(--style-surface)' })).toThrow(/surface.*itself/u)
  })

  it('needs a mode for an accent on a theme without one', () => {
    const theme = { colors: light.colors }

    expect(() =>
      // @ts-expect-error an accent needs a mode when the theme has none
      resolveTheme({ theme, accent: accents.olive })
    ).toThrow('Invalid accent or mode')
    expect(resolveTheme({ theme, accent: accents.olive, mode: 'dark' }).mode).toBe('dark')
  })
})
