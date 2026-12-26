// @vitest-environment node
/// <reference types="node" />

import { readFileSync } from 'node:fs'

import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

/*
 * Guards the published bundle, which Storybook and the other tests don't use:
 * they read the source. The build once dropped the CSS Modules class names, so
 * the components installed from npm rendered without any of their styles.
 */

type Polaris = typeof import('./index')

const dist = new URL('../dist/', import.meta.url)
const css = readFileSync(new URL('index.css', dist), 'utf8')
const classesInCss = new Set(
  [...css.matchAll(/\.(-?[_a-z][\w-]*)/giu)].map(([, className]) => className)
)

const components: Record<string, (polaris: Polaris) => ReactElement> = {
  Button: ({ Button }) => <Button>Save</Button>,
  Card: ({ Card }) => <Card>Content</Card>,
  Checkbox: ({ Checkbox }) => <Checkbox aria-label="Accept" />,
  Eyebrow: ({ Eyebrow }) => <Eyebrow>News</Eyebrow>,
  Field: ({ Field, Input }) => (
    <Field label="Name">
      <Input />
    </Field>
  ),
  Heading: ({ Heading }) => <Heading>Title</Heading>,
  Icon: ({ Icon }) => (
    <Icon>
      <path d="M4 12h16" />
    </Icon>
  ),
  Input: ({ Input }) => <Input aria-label="Name" />,
  Link: ({ Link }) => <Link href="/">Home</Link>,
  Radio: ({ Radio }) => <Radio aria-label="Option" />,
  Spinner: ({ Spinner }) => <Spinner />,
  Switch: ({ Switch }) => <Switch aria-label="Notifications" />,
  Tag: ({ Tag }) => <Tag>New</Tag>,
  Text: ({ Text }) => <Text>Body</Text>,
  Textarea: ({ Textarea }) => <Textarea aria-label="Message" />
}

describe.each(['index.mjs', 'index.js'])('published %s', (file) => {
  it.each(Object.entries(components))('styles %s', async (name, element) => {
    const polaris: Polaris = await import(new URL(file, dist).href)
    const html = renderToStaticMarkup(element(polaris))

    const classes = [...html.matchAll(/class="([^"]*)"/gu)].flatMap(([, value]) =>
      value.split(/\s+/u).filter(Boolean)
    )
    const moduleClasses = classes.filter((className) => !className.startsWith('polaris-'))

    expect(classes).toContain(`polaris-${name.toLowerCase()}`)
    expect(moduleClasses).not.toHaveLength(0)
    expect(moduleClasses.filter((className) => !classesInCss.has(className))).toEqual([])
  })
})
