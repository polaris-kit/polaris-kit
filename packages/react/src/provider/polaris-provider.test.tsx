import type { ComponentProps } from 'react'
import {
  accents,
  createStyle,
  darkTheme,
  lightTheme,
  paperDarkTheme,
  paperLightTheme,
  type Theme
} from '@polaris-kit/themes'
import { render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, expectTypeOf, it } from 'vitest'

import { Button } from '../components/button'
import { PolarisProvider, type PolarisProviderProps } from './polaris-provider'

const rootVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name)

/** A wrapper typed from the component, as consumers write them. */
function Wrapper(props: ComponentProps<typeof PolarisProvider>) {
  return <PolarisProvider {...props} />
}

describe('PolarisProvider', () => {
  it('renders its children', () => {
    render(
      <PolarisProvider>
        <Button>Save</Button>
      </PolarisProvider>
    )

    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('defaults to the light theme and the standard style', () => {
    render(<PolarisProvider />)

    expect(rootVar('--color-background')).toBe(lightTheme.colors.background)
    expect(rootVar('--style-hover-lift')).toBe('none')
    expect(rootVar('--space-4')).toBe('1rem')
  })

  it('applies a theme, style and accent by name', () => {
    render(<PolarisProvider theme="paperLight" look="brutal" accent="olive" />)

    expect(rootVar('--color-background')).toBe(paperLightTheme.colors.background)
    expect(rootVar('--color-primary')).toBe(accents.olive.modes.light.primary)
    expect(rootVar('--style-hover-lift')).toBe('translate(-4px, -4px)')
  })

  it('takes the accent mode from the theme', () => {
    render(<PolarisProvider theme="dark" accent="green" />)

    expect(rootVar('--color-background')).toBe(darkTheme.colors.background)
    expect(rootVar('--color-primary')).toBe(accents.green.modes.dark.primary)
  })

  it('accepts theme and style objects of your own', () => {
    const theme = { colors: { ...lightTheme.colors, background: '#FAFAF5' } }
    const style = createStyle('pixel', { radiusControl: '0px' })

    render(<PolarisProvider theme={theme} look={style} accent="ink" mode="light" />)

    expect(rootVar('--color-background')).toBe('#FAFAF5')
    expect(rootVar('--color-primary')).toBe(accents.ink.modes.light.primary)
    expect(rootVar('--style-radius-control')).toBe('0px')
  })

  it('passes the nonce to the style tag', () => {
    const { container } = render(<PolarisProvider nonce="abc123" />)

    expect(container.querySelector('style')).toHaveAttribute('nonce', 'abc123')
  })

  it('renders the theme on the server before its children', () => {
    const html = renderToString(
      <PolarisProvider theme="paperLight">
        <Button>Save</Button>
      </PolarisProvider>
    )

    expect(html.indexOf('<style')).toBeLessThan(html.indexOf('<button'))
    expect(html).toContain(`--color-background: ${paperLightTheme.colors.background};`)
  })

  it('throws for an accent on a theme of your own without a mode', () => {
    const props = {
      theme: { colors: lightTheme.colors },
      accent: 'green'
    } as unknown as PolarisProviderProps

    expect(() => renderToString(<PolarisProvider {...props} />)).toThrow('Invalid accent or mode')
  })

  it('requires a mode for an accent on a theme of your own without one', () => {
    expectTypeOf<{ theme: Theme; accent: 'green' }>().not.toExtend<PolarisProviderProps>()
    expectTypeOf<{ theme: Theme; accent: 'green'; mode: 'dark' }>().toExtend<PolarisProviderProps>()
    expectTypeOf<{ theme: 'paperDark'; accent: 'olive' }>().toExtend<PolarisProviderProps>()
  })

  it('rejects an unknown look name', () => {
    expect(() => renderToString(<PolarisProvider look={'Brutal' as never} />)).toThrow(
      'Unknown look provided to PolarisProvider: Brutal'
    )
  })

  it('rejects an unknown accent name', () => {
    expect(() => renderToString(<PolarisProvider accent={'red' as never} />)).toThrow(
      'Unknown accent provided to PolarisProvider: red'
    )
  })

  describe('with a light and a dark theme', () => {
    afterEach(() => document.documentElement.removeAttribute('data-color-mode'))

    it('shows the light theme until the page is in dark mode', () => {
      render(<PolarisProvider lightTheme="paperLight" darkTheme="paperDark" accent="olive" />)

      expect(rootVar('--color-background')).toBe(paperLightTheme.colors.background)
      expect(rootVar('--color-primary')).toBe(accents.olive.modes.light.primary)
    })

    it('switches to the dark theme and accent with data-color-mode', () => {
      render(
        <PolarisProvider
          lightTheme="paperLight"
          darkTheme="paperDark"
          look="brutal"
          accent="olive"
        />
      )
      document.documentElement.setAttribute('data-color-mode', 'dark')

      expect(rootVar('--color-background')).toBe(paperDarkTheme.colors.background)
      expect(rootVar('--color-primary')).toBe(accents.olive.modes.dark.primary)
      expect(rootVar('--style-hover-lift')).toBe('translate(-4px, -4px)')
    })

    it('follows prefers-color-scheme before data-color-mode is set', () => {
      const html = renderToString(<PolarisProvider lightTheme="light" darkTheme="dark" />)

      expect(html).toContain('@media (prefers-color-scheme: dark)')
      expect(html).toContain(':root:not([data-color-mode])')
    })

    it('rejects a fixed theme together with the pair', () => {
      const props = {
        theme: 'light',
        lightTheme: 'light',
        darkTheme: 'dark'
      } as unknown as PolarisProviderProps

      expect(() => renderToString(<PolarisProvider {...props} />)).toThrow(
        'either theme or lightTheme and darkTheme'
      )
    })

    it('can be wrapped with the props type of the component', () => {
      render(<Wrapper theme="dark" />)

      expect(rootVar('--color-background')).toBe(darkTheme.colors.background)
    })

    it('rejects half of the pair', () => {
      const props = { lightTheme: 'light' } as unknown as PolarisProviderProps

      expect(() => renderToString(<PolarisProvider {...props} />)).toThrow(
        'either theme or lightTheme and darkTheme'
      )
    })
  })
})
