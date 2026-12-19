import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Input } from './input'

function Controlled() {
  const [value, setValue] = useState('')
  return (
    <>
      <Input
        aria-label="Search"
        value={value}
        onChange={(e) => setValue(e.target.value.toUpperCase())}
      />
      <output>{value}</output>
    </>
  )
}

describe('Input', () => {
  it('renders a text input with its classes and attributes', () => {
    render(<Input placeholder="you@example.com" className="extra" />)
    const input = screen.getByPlaceholderText('you@example.com')

    expect(input).toHaveClass('input', 'polaris-input', 'extra')
    expect(input).toHaveRole('textbox')
  })

  it('accepts typing and reports changes', async () => {
    const onChange = vi.fn()
    render(<Input aria-label="Name" onChange={onChange} />)

    await userEvent.type(screen.getByRole('textbox', { name: 'Name' }), 'Mateus')

    expect(screen.getByRole('textbox')).toHaveValue('Mateus')
    expect(onChange).toHaveBeenCalledTimes(6)
  })

  it('works as a controlled input', async () => {
    render(<Controlled />)

    await userEvent.type(screen.getByRole('textbox'), 'ok')

    expect(screen.getByRole('textbox')).toHaveValue('OK')
    expect(screen.getByRole('status')).toHaveTextContent('OK')
  })

  it('ignores typing while disabled', async () => {
    render(<Input aria-label="Locked" disabled defaultValue="fixed" />)

    await userEvent.type(screen.getByRole('textbox'), 'x')

    expect(screen.getByRole('textbox')).toBeDisabled()
    expect(screen.getByRole('textbox')).toHaveValue('fixed')
  })

  it('passes the input type through', () => {
    render(<Input aria-label="Password" type="password" />)

    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
  })

  it('forwards its ref', () => {
    const ref = { current: null as HTMLInputElement | null }
    render(<Input ref={ref} aria-label="Ref" />)

    expect(ref.current).toBe(screen.getByRole('textbox'))
  })
})
