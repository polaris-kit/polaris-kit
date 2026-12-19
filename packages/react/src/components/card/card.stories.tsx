import type { Meta, StoryObj } from '@storybook/react'
import { Card } from './card'
import { Eyebrow } from '../eyebrow'
import { Heading } from '../heading'
import { Text } from '../text'
import { Tag } from '../tag'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ maxWidth: 380 }}>{Story()}</div>]
}

export default meta
type Story = StoryObj<typeof Card>

const body = (
  <div style={{ display: 'grid', gap: 12 }}>
    <Eyebrow>01 / Apps desktop</Eyebrow>
    <Heading as="h3">Licht Launcher</Heading>
    <Text size="sm">
      Minecraft Java launcher with mod loaders, modpacks and automatic Java setup.
    </Text>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Tag>Tauri</Tag>
      <Tag>Rust</Tag>
      <Tag>React</Tag>
    </div>
  </div>
)

export const Default: Story = { args: { children: body } }

/** A whole-card link: hover strengthens the stroke, focus shows the ring. */
export const Interactive: Story = {
  args: { interactive: true, asChild: true, children: <a href="#licht">{body}</a> }
}
