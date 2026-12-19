import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Field } from './field'
import { Input } from '../input'

describe('Field', () => {
  it('labels its control', () => {
    render(
      <Field label="Email">
        <Input />
      </Field>
    )

    expect(screen.getByLabelText('Email')).toBe(screen.getByRole('textbox'))
  })

  it('describes the control with the hint', () => {
    render(
      <Field label="Email" hint="We only use it to reply.">
        <Input />
      </Field>
    )

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('We only use it to reply.')
    expect(screen.getByRole('textbox')).not.toBeInvalid()
  })

  it('shows the error instead of the hint and marks the control invalid', () => {
    render(
      <Field label="Email" hint="We only use it to reply." error="Enter a valid email.">
        <Input />
      </Field>
    )
    const input = screen.getByRole('textbox')

    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription('Enter a valid email.')
    expect(screen.queryByText('We only use it to reply.')).not.toBeInTheDocument()
  })

  it.each([false, ''])('keeps showing the hint when error is %j', (error) => {
    render(
      <Field label="Email" hint="We only use it to reply." error={error}>
        <Input />
      </Field>
    )
    const input = screen.getByRole('textbox')

    expect(input).not.toBeInvalid()
    expect(input).toHaveAccessibleDescription('We only use it to reply.')
  })

  it('marks the control required, with a marker hidden from assistive tech', () => {
    render(
      <Field label="Name" required>
        <Input />
      </Field>
    )

    expect(screen.getByRole('textbox')).toBeRequired()
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeInTheDocument()
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')
  })

  it("keeps the control's own id and description", () => {
    render(
      <>
        <p id="extra">Extra context.</p>
        <Field label="Email" hint="Hint.">
          <Input id="email" aria-describedby="extra" />
        </Field>
      </>
    )
    const input = screen.getByLabelText('Email')

    expect(input).toHaveAttribute('id', 'email')
    expect(input).toHaveAccessibleDescription('Extra context. Hint.')
  })
})
