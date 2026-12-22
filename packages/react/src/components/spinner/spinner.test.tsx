import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Spinner } from './spinner'

describe('Spinner', () => {
  it('is announced as a loading status', () => {
    render(<Spinner />)

    expect(screen.getByRole('status', { name: 'Loading' })).toHaveClass('md', 'polaris-spinner')
  })

  it('takes a translated label', () => {
    render(<Spinner aria-label="Carregando" size="sm" />)

    expect(screen.getByRole('status', { name: 'Carregando' })).toHaveClass('sm')
  })
})
