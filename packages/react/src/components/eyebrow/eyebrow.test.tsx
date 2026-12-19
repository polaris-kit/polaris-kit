import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Eyebrow } from './eyebrow'

describe('Eyebrow', () => {
  it('renders a paragraph without a marker by default', () => {
    const { container } = render(<Eyebrow>Projects</Eyebrow>)

    expect(screen.getByText('Projects').tagName).toBe('P')
    expect(container.querySelector('.marker')).toBeNull()
  })

  it('renders a decorative marker and a custom element', () => {
    const { container } = render(
      <Eyebrow as="span" marker>
        Contact
      </Eyebrow>
    )

    expect(screen.getByText('Contact').tagName).toBe('SPAN')
    expect(container.querySelector('.marker')).toHaveAttribute('aria-hidden', 'true')
  })
})
