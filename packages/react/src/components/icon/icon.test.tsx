import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Icon } from './icon'

describe('Icon', () => {
  it('renders its paths in a 24px viewBox at the default size', () => {
    render(
      <Icon data-testid="icon">
        <path d="M5 12h14" />
      </Icon>
    )
    const icon = screen.getByTestId('icon')

    expect(icon).toHaveAttribute('viewBox', '0 0 24 24')
    expect(icon).toHaveClass('icon', 'md', 'polaris-icon')
    expect(icon.querySelector('path')).toHaveAttribute('d', 'M5 12h14')
  })

  it('can be labelled as an image', () => {
    render(
      <Icon role="img" aria-label="Arrow" size="lg">
        <path d="M5 12h14" />
      </Icon>
    )

    expect(screen.getByRole('img', { name: 'Arrow' })).toHaveClass('lg')
  })
})
