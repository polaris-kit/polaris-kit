import type { CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { applyStyle, styles } from '@polaris-kit/themes'
import type { StyleName } from '@polaris-kit/themes'

import { Button, Heading, Text } from '../../../packages/react/src'
import { Input } from '../../../packages/react/src/components/input'
import { Switch } from '../../../packages/react/src/components/switch'
import { Checkbox } from '../../../packages/react/src/components/checkbox'

const STYLE_NAMES = Object.keys(styles) as StyleName[]

/**
 * A surface built only from `--style-*` variables, the way a Card
 * component would read them.
 */
const surface: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-2)',
  padding: 'var(--style-surface-padding)',
  background: 'var(--style-surface)',
  backdropFilter: 'blur(var(--style-surface-blur))',
  border: 'var(--style-stroke-width) solid var(--style-stroke-color)',
  borderRadius: 'var(--style-radius-surface)',
  boxShadow: 'var(--style-shadow-surface)',
  position: 'relative'
}

const cell: CSSProperties = {
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--space-4)',
  padding: 'var(--space-4)',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--color-border)',
  background: 'var(--color-background)'
}

/** Glass needs color behind it: three brand-colored shapes. */
function GlassGround() {
  const blob = (style: CSSProperties): CSSProperties => ({
    position: 'absolute',
    borderRadius: 'var(--radius-full)',
    ...style
  })

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
      <span style={blob({ width: 144, height: 144, left: -32, top: 32, background: '#3B82F6' })} />
      <span
        style={blob({ width: 112, height: 112, right: -24, top: 112, background: '#F472B6' })}
      />
      <span style={blob({ width: 80, height: 80, right: 48, top: -24, background: '#FBBF24' })} />
    </div>
  )
}

function StyleCell({ name }: { name: StyleName }) {
  return (
    <div
      style={cell}
      ref={(el) => {
        if (el) applyStyle(styles[name], el)
      }}
    >
      {name === 'glass' && <GlassGround />}

      <code
        style={{
          position: 'relative',
          fontFamily: 'var(--font-family-mono)',
          fontSize: 'var(--font-size-xs)',
          color: 'var(--color-muted-foreground)'
        }}
      >
        data-style="{name}"
      </code>

      <section style={surface}>
        <Heading as="h4">One API, five looks</Heading>
        <Text size="sm" style={{ color: 'var(--color-muted-foreground)' }}>
          Same props. The style changes shape, depth and type.
        </Text>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-2)',
            marginTop: 'var(--space-2)'
          }}
        >
          <Button size="sm">Play</Button>
          <Button size="sm" variant="outline">
            Configure
          </Button>
        </div>
      </section>

      <div style={{ position: 'relative' }}>
        <Input placeholder="Search content" aria-label={`Search content (${name})`} />
      </div>

      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-4)'
        }}
      >
        <Switch defaultChecked aria-label={`Enabled (${name})`} />
        <Checkbox defaultChecked aria-label={`Synced (${name})`} />
      </div>
    </div>
  )
}

function StyleMatrix() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 'var(--space-3)'
      }}
    >
      {STYLE_NAMES.map((name) => (
        <StyleCell key={name} name={name} />
      ))}
    </div>
  )
}

const meta: Meta<typeof StyleMatrix> = {
  title: 'Foundations/Styles',
  component: StyleMatrix,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Polaris has three independent axes: theme (light/dark), style and accent. ' +
          'A style only sets `--style-*` CSS variables via `applyStyle(style, element)`, ' +
          'so the same components take five looks without new props. ' +
          'Use the Style and Accent toolbars to switch every story.'
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof StyleMatrix>

export const Matrix: Story = {}
