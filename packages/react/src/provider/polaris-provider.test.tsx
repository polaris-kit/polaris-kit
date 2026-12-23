import { accents, createStyle, darkTheme, lightTheme, paperLightTheme } from '@polaris-kit/themes'
import { render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Button } from '../components/button'
import { PolarisProvider } from './polaris-provider'

const rootVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name)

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
    const theme = { colors: lightTheme.colors }

    expect(() => renderToString(<PolarisProvider theme={theme} accent="green" />)).toThrow(
      'Invalid accent or mode'
    )
  })
})
