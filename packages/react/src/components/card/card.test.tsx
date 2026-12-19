import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Card } from './card'

describe('Card', () => {
  it('renders a padded surface', () => {
    render(<Card data-testid="card">Content</Card>)
    const card = screen.getByTestId('card')

    expect(card.tagName).toBe('DIV')
    expect(card).toHaveClass('card', 'polaris-card')
    expect(card).not.toHaveClass('flush', 'interactive')
  })

  it('drops the padding with padding="none"', () => {
    render(
      <Card data-testid="card" padding="none">
        Media
      </Card>
    )

    expect(screen.getByTestId('card')).toHaveClass('flush')
  })

  it('becomes an interactive link with asChild', () => {
    render(
      <Card asChild interactive>
        <a href="/licht">Licht</a>
      </Card>
    )
    const link = screen.getByRole('link', { name: 'Licht' })

    expect(link).toHaveClass('card', 'interactive')
  })
})
