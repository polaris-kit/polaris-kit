import type { Meta, StoryObj } from '@storybook/react'
import { Field } from './field'
import { Input } from '../input'
import { Textarea } from '../textarea'

const meta: Meta<typeof Field> = {
  title: 'Components/Field',
  component: Field,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>]
}

export default meta
type Story = StoryObj<typeof Field>

export const Default: Story = {
  args: {
    label: 'Email',
    hint: 'We only use it to reply.',
    children: <Input type="email" placeholder="you@example.com" />
  }
}

export const Required: Story = {
  args: { label: 'Name', required: true, children: <Input placeholder="Your name" /> }
}

export const WithError: Story = {
  args: {
    label: 'Email',
    hint: 'We only use it to reply.',
    error: 'Enter a valid email address.',
    children: <Input type="email" defaultValue="mateus@" />
  }
}

export const WithTextarea: Story = {
  args: {
    label: 'Message',
    hint: 'A few lines are enough.',
    children: <Textarea rows={4} placeholder="Tell me about your project" />
  }
}
