import type { Meta, StoryObj } from '@storybook/react'
import { Eyebrow } from './eyebrow'

const meta: Meta<typeof Eyebrow> = {
  title: 'Components/Eyebrow',
  component: Eyebrow,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof Eyebrow>

export const Default: Story = { args: { children: 'Desenvolvedor de software' } }

/** With the square marker used on mateusneiva.com. Try the brutal style. */
export const WithMarker: Story = { args: { children: 'Desenvolvedor de software', marker: true } }
