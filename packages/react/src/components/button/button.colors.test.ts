// @vitest-environment node
/// <reference types="node" />

import { readFileSync } from 'node:fs'

import { darkTheme, lightTheme, paperDarkTheme, paperLightTheme } from '@polaris-kit/themes'
import { describe, expect, it } from 'vitest'

import type { ButtonProps } from './button'

/*
 * Guards the contract between the Button stylesheet and the themes: every
 * `color` the component accepts needs a class, and every `--color-*` that
 * class reads must be a token the themes actually define. A missing token
 * makes the browser silently drop the declaration, which is how success,
 * warning and danger buttons once rendered without hover or text colors.
 */

const css = ['button.module.css', 'button.generated.module.css']
  .map((file) => readFileSync(new URL(file, import.meta.url), 'utf8'))
  .join('\n')

const colors = [
  'primary',
  'secondary',
  'neutral',
  'success',
  'warning',
  'danger'
] as const satisfies readonly NonNullable<ButtonProps['color']>[]

const toKebab = (key: string) => key.replaceAll(/[A-Z]/gu, (char) => `-${char.toLowerCase()}`)

const ruleBody = (className: string) =>
  [...css.matchAll(new RegExp(`\\.${className}\\s*\\{([^}]*)\\}`, 'gu'))]
    .map(([, body]) => body)
    .join('\n')

const themes = { darkTheme, lightTheme, paperDarkTheme, paperLightTheme }

describe('Button colors', () => {
  it.each(colors)('%s defines every color variable the variants read', (color) => {
    const body = ruleBody(color)

    for (const variable of [
      '--button-color-fill',
      '--button-color-fill-hover',
      '--button-color-foreground',
      '--button-color-stroke',
      '--button-color-tint'
    ]) {
      expect(body, `.${color} is missing ${variable}`).toContain(`${variable}:`)
    }
  })

  it.each(Object.entries(themes))('%s defines every --color-* the button uses', (_, theme) => {
    const defined = new Set(Object.keys(theme.colors).map((key) => `--color-${toKebab(key)}`))
    const used = new Set(css.match(/--color-[a-z-]+/gu))

    expect(used.size).toBeGreaterThan(0)
    for (const variable of used) {
      expect(defined, `${variable} is not a theme token`).toContain(variable)
    }
  })
})
