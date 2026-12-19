import type { Meta, StoryObj } from '@storybook/react'
import { Tag } from './tag'

const meta: Meta<typeof Tag> = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  argTypes: { size: { control: 'select', options: ['sm', 'md'] } }
}

export default meta
type Story = StoryObj<typeof Tag>

export const Default: Story = { args: { children: 'TypeScript' } }

export const Small: Story = { args: { children: 'shiva / toolbox', size: 'sm' } }

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {['Next.js', 'TypeScript', 'Stripe', 'Zustand'].map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </div>
  )
}
