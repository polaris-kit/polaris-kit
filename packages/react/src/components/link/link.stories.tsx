import type { Meta, StoryObj } from '@storybook/react'
import { Link } from './link'

const meta: Meta<typeof Link> = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
  argTypes: {
    underline: { control: 'select', options: ['hover', 'always', 'none'] },
    tone: { control: 'select', options: ['primary', 'inherit'] }
  }
}

export default meta
type Story = StoryObj<typeof Link>

/** Hover or tab to it: the underline grows from the left. */
export const Default: Story = { args: { href: '#', children: 'Explore os projetos' } }

export const Inherit: Story = { args: { href: '#', children: 'Sobre', tone: 'inherit' } }

export const InText: Story = {
  render: () => (
    <p style={{ maxWidth: 420, lineHeight: 1.6 }}>
      Transformo desafios em{' '}
      <Link href="#" underline="always">
        experiências digitais
      </Link>{' '}
      — com atenção ao design, à arquitetura e aos detalhes.
    </p>
  )
}
