import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Switch } from './switch'
import { Field } from '../field'

function Controlled() {
  const [on, setOn] = useState(false)
  return <Switch aria-label="Wi-Fi" checked={on} onChange={(e) => setOn(e.target.checked)} />
}

describe('Switch', () => {
  it('renders a switch with its classes', () => {
    render(<Switch aria-label="Sync" />)
    const toggle = screen.getByRole('switch', { name: 'Sync' })

    expect(toggle).not.toBeChecked()
    expect(toggle).toHaveClass('input', 'polaris-switch')
  })

  it('toggles when uncontrolled and reports its state', async () => {
    const onChange = vi.fn()
    render(<Switch aria-label="Sync" onChange={onChange} />)
    const toggle = screen.getByRole('switch')

    await userEvent.click(toggle)

    expect(toggle).toBeChecked()
    expect(onChange).toHaveBeenCalledOnce()
  })

  it('starts on with defaultChecked', () => {
    render(<Switch aria-label="Sync" defaultChecked />)

    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('follows a controlled checked prop', async () => {
    render(<Controlled />)

    await userEvent.click(screen.getByRole('switch'))
    expect(screen.getByRole('switch')).toBeChecked()

    await userEvent.keyboard(' ')
    expect(screen.getByRole('switch')).not.toBeChecked()
  })

  it('cannot be toggled while disabled', async () => {
    render(<Switch aria-label="Locked" disabled />)

    await userEvent.click(screen.getByRole('switch'))

    expect(screen.getByRole('switch')).not.toBeChecked()
  })

  it('takes its name from a Field label', () => {
    render(
      <Field label="Auto-update" hint="Updates mods on launch.">
        <Switch />
      </Field>
    )

    const toggle = screen.getByRole('switch', { name: 'Auto-update' })
    expect(toggle).toHaveAccessibleDescription('Updates mods on launch.')
  })

  it('forwards its ref to the input', () => {
    const ref = { current: null as HTMLInputElement | null }
    render(<Switch ref={ref} aria-label="Ref" />)

    expect(ref.current).toBe(screen.getByRole('switch'))
  })
})
