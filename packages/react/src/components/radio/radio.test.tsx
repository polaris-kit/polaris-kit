import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Radio } from './radio'

function Group() {
  return (
    <fieldset>
      <legend>Plan</legend>
      <label>
        <Radio name="plan" value="free" defaultChecked /> Free
      </label>
      <label>
        <Radio name="plan" value="pro" /> Pro
      </label>
      <label>
        <Radio name="plan" value="team" disabled /> Team
      </label>
    </fieldset>
  )
}

describe('Radio', () => {
  it('renders radios with their classes', () => {
    render(<Group />)

    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.getByRole('radio', { name: 'Free' })).toHaveClass('radio', 'polaris-radio')
  })

  it('selects one option at a time in a group', async () => {
    render(<Group />)

    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked()
    await userEvent.click(screen.getByRole('radio', { name: 'Pro' }))

    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Free' })).not.toBeChecked()
  })

  it('skips disabled options', async () => {
    render(<Group />)

    await userEvent.click(screen.getByRole('radio', { name: 'Team' }))

    expect(screen.getByRole('radio', { name: 'Team' })).not.toBeChecked()
    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked()
  })

  it('moves the selection with the arrow keys', async () => {
    render(<Group />)

    await userEvent.click(screen.getByRole('radio', { name: 'Free' }))
    await userEvent.keyboard('{ArrowDown}')

    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked()
  })

  it('exposes the group name to assistive tech', () => {
    render(<Group />)

    expect(screen.getByRole('group', { name: 'Plan' })).toBeInTheDocument()
  })
})
