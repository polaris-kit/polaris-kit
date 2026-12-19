import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'outline', 'ghost']
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    },
    disabled: {
      control: 'boolean'
    },
    onClick: { action: 'clicked' }
  }
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'solid',
    size: 'md'
  }
}

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'solid',
    color: 'secondary',
    size: 'md'
  }
}

export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
    size: 'md'
  }
}

export const Ghost: Story = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost',
    size: 'md'
  }
}

export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true
  }
}

export const Loading: Story = {
  args: {
    isLoading: true,
    children: 'Primary Button'
  }
}

const ArrowUpRight = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
)

/** Pass an icon in `endContent`, as the portfolio does with an up-right arrow. */
export const WithArrow: Story = {
  args: {
    children: 'Explore os projetos',
    variant: 'solid',
    size: 'md',
    endContent: <ArrowUpRight />
  }
}

const colors = ['primary', 'secondary', 'neutral', 'success', 'warning', 'danger'] as const
const variants = ['solid', 'outline', 'ghost'] as const

/** Every `color` in every variant, to check contrast and hover per theme and style. */
export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {variants.map((variant) => (
        <div key={variant} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {colors.map((color) => (
            <Button key={color} {...args} variant={variant} color={color}>
              {color}
            </Button>
          ))}
        </div>
      ))}
    </div>
  )
}
