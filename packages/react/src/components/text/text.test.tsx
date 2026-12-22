import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Text } from './text'

describe('Text', () => {
  it('renders a paragraph with the default size, weight and alignment', () => {
    render(<Text>Design engineer.</Text>)
    const text = screen.getByText('Design engineer.')

    expect(text.tagName).toBe('P')
    expect(text).toHaveClass('text', 'md', 'normal', 'left', 'polaris-text')
  })

  it('renders the element set by `as`', () => {
    render(<Text as="span">Inline</Text>)

    expect(screen.getByText('Inline').tagName).toBe('SPAN')
  })

  it('styles its child element with `asChild`', () => {
    render(
      <Text asChild size="sm">
        <a href="/about">About</a>
      </Text>
    )

    expect(screen.getByRole('link', { name: 'About' })).toHaveClass('text', 'sm', 'polaris-text')
  })

  it('passes other props through', () => {
    render(<Text id="intro">Hello</Text>)

    expect(screen.getByText('Hello')).toHaveAttribute('id', 'intro')
  })
})
