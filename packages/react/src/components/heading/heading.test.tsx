import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Heading } from './heading'

describe('Heading', () => {
  it('renders a level 2 heading by default', () => {
    render(<Heading>Projects</Heading>)

    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toHaveClass(
      'heading',
      'h2',
      'polaris-heading'
    )
  })

  it('renders the level set by `as`', () => {
    render(<Heading as="h1">Mateus Neiva</Heading>)

    expect(screen.getByRole('heading', { level: 1, name: 'Mateus Neiva' })).toHaveClass('h1')
  })

  it('styles its child element with `asChild`', () => {
    render(
      <Heading asChild>
        <a href="/projects">Projects</a>
      </Heading>
    )

    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveClass('heading', 'polaris-heading')
  })
})
