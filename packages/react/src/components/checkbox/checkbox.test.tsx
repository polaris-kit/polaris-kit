import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Checkbox } from './checkbox'

function Controlled() {
  const [checked, setChecked] = useState(true)
  return (
    <Checkbox
      aria-label="Controlled"
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  )
}

describe('Checkbox', () => {
  it('renders an unchecked checkbox with its classes', () => {
    render(<Checkbox aria-label="Accept terms" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })

    expect(checkbox).not.toBeChecked()
    expect(checkbox).toHaveClass('checkbox', 'polaris-checkbox')
  })

  it('toggles on click and with the space key', async () => {
    const onChange = vi.fn()
    render(<Checkbox aria-label="Synced" onChange={onChange} />)
    const checkbox = screen.getByRole('checkbox')

    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()

    await userEvent.keyboard(' ')
    expect(checkbox).not.toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  it('is toggled by clicking its label', async () => {
    render(
      <label>
        <Checkbox /> Newsletter
      </label>
    )

    await userEvent.click(screen.getByText('Newsletter'))

    expect(screen.getByRole('checkbox', { name: 'Newsletter' })).toBeChecked()
  })

  it('follows a controlled checked prop', async () => {
    render(<Controlled />)

    expect(screen.getByRole('checkbox')).toBeChecked()
    await userEvent.click(screen.getByRole('checkbox'))
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('cannot be toggled while disabled', async () => {
    render(<Checkbox aria-label="Locked" disabled />)

    await userEvent.click(screen.getByRole('checkbox'))

    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('forwards its ref', () => {
    const ref = { current: null as HTMLInputElement | null }
    render(<Checkbox ref={ref} aria-label="Ref" />)

    expect(ref.current).toBe(screen.getByRole('checkbox'))
  })
})
