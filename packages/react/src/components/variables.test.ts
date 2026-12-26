// @vitest-environment node
/// <reference types="node" />

import { readdirSync, readFileSync } from 'node:fs'

import { getThemeCss, lightTheme, standardStyle } from '@polaris-kit/themes'
import { describe, expect, it } from 'vitest'

/*
 * A misspelled variable makes the browser drop the declaration without an
 * error. The large Button once read `--font-size-md`, which doesn't exist, so
 * its text took the size of the page.
 */

const declared = /(--[\w-]+)\s*:/gu
const names = (css: string, pattern: RegExp) => [...css.matchAll(pattern)].map(([, name]) => name)

const themeVariables = names(getThemeCss({ theme: lightTheme, style: standardStyle }), declared)

const components = readdirSync(new URL('.', import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => name)

function componentCss(name: string) {
  const folder = new URL(`${name}/`, import.meta.url)

  return readdirSync(folder)
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(new URL(file, folder), 'utf8'))
    .join('\n')
}

describe('component CSS', () => {
  it.each(components)('%s only reads variables that exist', (name) => {
    const css = componentCss(name)
    const known = new Set([...themeVariables, ...names(css, declared)])

    expect(names(css, /var\(\s*(--[\w-]+)/gu).filter((variable) => !known.has(variable))).toEqual(
      []
    )
  })
})
