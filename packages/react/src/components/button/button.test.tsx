import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './button'

describe('Button', () => {
  it('renders a button with its label and default classes', () => {
    render(<Button>Save</Button>)
    const button = screen.getByRole('button', { name: 'Save' })

    expect(button).toHaveClass('button', 'solid', 'primary', 'md', 'polaris-button')
    expect(button).toHaveAttribute('aria-busy', 'false')
  })

  it('applies variant, color and size', () => {
    render(
      <Button variant="outline" color="danger" size="lg">
        Delete
      </Button>
    )

    expect(screen.getByRole('button')).toHaveClass('outline', 'danger', 'lg')
  })

  it('calls onClick', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Go</Button>)

    await userEvent.click(screen.getByRole('button'))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick while disabled', () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Go
      </Button>
    )

    fireEvent.click(screen.getByRole('button'))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('is busy and disabled while loading, keeping its accessible name', () => {
    render(<Button isLoading>Saving</Button>)
    const button = screen.getByRole('button', { name: 'Saving' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toHaveClass('loading')
  })

  it('renders start and end content around the label', () => {
    render(
      <Button startContent={<span data-testid="start" />} endContent={<span data-testid="end" />}>
        Next
      </Button>
    )

    const label = screen.getByText('Next')
    expect(screen.getByTestId('start').compareDocumentPosition(label)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING
    )
    expect(screen.getByTestId('end').compareDocumentPosition(label)).toBe(
      Node.DOCUMENT_POSITION_PRECEDING
    )
  })

  it('forwards its ref and extra props', () => {
    const ref = { current: null as HTMLButtonElement | null }
    render(
      <Button ref={ref} type="submit" className="extra">
        Send
      </Button>
    )

    expect(ref.current).toBe(screen.getByRole('button'))
    expect(ref.current).toHaveAttribute('type', 'submit')
    expect(ref.current).toHaveClass('extra')
  })
})
