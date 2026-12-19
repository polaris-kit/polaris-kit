import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Textarea } from './textarea'

describe('Textarea', () => {
  it('renders a multi-line text box with its classes', () => {
    render(<Textarea aria-label="Message" rows={4} />)
    const textarea = screen.getByRole('textbox', { name: 'Message' })

    expect(textarea.tagName).toBe('TEXTAREA')
    expect(textarea).toHaveAttribute('rows', '4')
    expect(textarea).toHaveClass('textarea', 'polaris-textarea')
  })

  it('accepts multi-line text', async () => {
    render(<Textarea aria-label="Message" />)

    await userEvent.type(screen.getByRole('textbox'), 'one{enter}two')

    expect(screen.getByRole('textbox')).toHaveValue('one\ntwo')
  })

  it('forwards its ref', () => {
    const ref = { current: null as HTMLTextAreaElement | null }
    render(<Textarea ref={ref} aria-label="Ref" />)

    expect(ref.current).toBe(screen.getByRole('textbox'))
  })
})
