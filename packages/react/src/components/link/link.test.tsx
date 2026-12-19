import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Link } from './link'

describe('Link', () => {
  it('renders an anchor with the hover underline and primary tone by default', () => {
    render(<Link href="/projects">Projects</Link>)
    const link = screen.getByRole('link', { name: 'Projects' })

    expect(link).toHaveAttribute('href', '/projects')
    expect(link).toHaveClass('link', 'hover', 'primary', 'polaris-link')
  })

  it('applies underline and tone', () => {
    render(
      <Link href="#" underline="always" tone="inherit">
        About
      </Link>
    )

    expect(screen.getByRole('link')).toHaveClass('always', 'inherit')
  })

  it('styles its child with asChild', () => {
    render(
      <Link asChild>
        <a href="/router">Router link</a>
      </Link>
    )
    const link = screen.getByRole('link', { name: 'Router link' })

    expect(link).toHaveAttribute('href', '/router')
    expect(link).toHaveClass('link')
  })
})
