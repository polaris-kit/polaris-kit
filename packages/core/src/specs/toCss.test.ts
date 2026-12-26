import { describe, expect, it } from 'vitest'

import { toCss } from './index'

describe('toCss', () => {
  it('writes sizes in rem and details in px', () => {
    const css = toCss('switch', { base: { thumb: { size: 20, inset: 2 }, focus: { glow: 3 } } })

    expect(css).toContain('--switch-thumb-size: 1.25rem;')
    expect(css).toContain('--switch-thumb-inset: 2px;')
    expect(css).toContain('--switch-focus-glow: 3px;')
  })

  it('writes theme colors, also mixed', () => {
    const css = toCss('button', {
      base: {
        label: { foreground: 'mutedForeground' },
        hover: { fill: { color: 'foreground', amount: 0.85, over: 'background' } }
      }
    })

    expect(css).toContain('--button-label-foreground: var(--color-muted-foreground);')
    expect(css).toContain(
      '--button-hover-fill: color-mix(in srgb, var(--color-foreground) 85%, var(--color-background));'
    )
  })

  it('reads the active style, with the standard look when there is none', () => {
    const css = toCss('input', {
      base: { field: { height: { style: 'controlHeightMd' }, radius: { style: 'radiusControl' } } }
    })

    expect(css).toContain('--input-field-height: var(--style-control-height-md, 2.5rem);')
    expect(css).toContain('--input-field-radius: var(--style-radius-control, var(--radius-md));')
  })

  it('writes opacity as a number and amounts as percentages', () => {
    const css = toCss('button', { base: { disabled: { opacity: 0.5 }, hover: { amount: 0.07 } } })

    expect(css).toContain('--button-disabled-opacity: 0.5;')
    expect(css).toContain('--button-hover-amount: 7%;')
  })

  it('gives every option a class that sets the same variables', () => {
    const css = toCss('button', {
      base: {},
      variants: { size: { sm: { height: 32 }, lg: { height: 48 } } }
    })

    expect(css).toContain('.sm {\n  --button-size-height: 2rem;\n}')
    expect(css).toContain('.lg {\n  --button-size-height: 3rem;\n}')
  })
})
