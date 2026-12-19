import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Tag } from './tag'

describe('Tag', () => {
  it('renders its text at the default size', () => {
    render(<Tag>TypeScript</Tag>)

    expect(screen.getByText('TypeScript')).toHaveClass('tag', 'md', 'polaris-tag')
  })

  it('renders a decorative start icon', () => {
    render(<Tag startContent={<svg data-testid="logo" />}>React</Tag>)

    expect(screen.getByTestId('logo').parentElement).toHaveAttribute('aria-hidden', 'true')
  })
})
