import { standardStyle, type StyleTokens } from '@polaris-kit/themes'
import { toRem } from '@polaris-kit/tokens'

import type { ComponentSpec, SpecColor, SpecLength, SpecProperties } from './types'

/**
 * What the components show when no style is applied, where it isn't the value
 * of the standard style.
 */
const withoutStyle: Partial<StyleTokens> = {
  controlText: '0.875rem',
  strokeStrong: 'var(--color-border)'
}

function toKebabCase(name: string) {
  return name.replaceAll(/([a-z\d])([A-Z])/gu, '$1-$2').toLowerCase()
}

function styleVariable({ style }: { style: keyof StyleTokens }) {
  const fallback = withoutStyle[style] ?? standardStyle.tokens[style]

  return `var(--style-${toKebabCase(style)}, ${fallback})`
}

/** Rounds because `0.07 * 100` is `7.000000000000001`. */
function percentage(share: number) {
  return `${Number((share * 100).toFixed(2))}%`
}

function pixels(value: number) {
  return `${value}px`
}

function length(value: SpecLength) {
  return typeof value === 'number' ? toRem(value) : styleVariable(value)
}

function color(value: SpecColor): string {
  if (typeof value === 'string') return `var(--color-${toKebabCase(value)})`
  if ('style' in value) return styleVariable(value)

  return `color-mix(in srgb, ${color(value.color)} ${percentage(value.amount)}, ${color(value.over)})`
}

type Writers = {
  [Property in keyof SpecProperties]-?: (value: NonNullable<SpecProperties[Property]>) => string
}

/** How to write each property as CSS. */
const writers: Writers = {
  width: length,
  height: length,
  size: length,
  gap: length,
  paddingX: length,
  text: length,
  travel: length,
  inset: pixels,
  glow: pixels,
  radius: styleVariable,

  fill: color,
  fillHover: color,
  stroke: color,
  foreground: color,
  tint: color,

  opacity: String,
  amount: percentage
}

function declarations(prefix: string, properties: SpecProperties) {
  return (Object.keys(properties) as (keyof SpecProperties)[]).map((property) => {
    const write = writers[property] as (value: unknown) => string

    return `  --${prefix}-${toKebabCase(property)}: ${write(properties[property])};`
  })
}

function rule(className: string, lines: string[]) {
  return `.${className} {\n${lines.join('\n')}\n}\n`
}

/**
 * Writes a spec as a CSS Module. `base` holds the variables of every part, such
 * as `--switch-thumb-size`, and each option of a variant has a class that sets
 * the same variables, such as `--button-size-height` in `sm` and `lg`.
 *
 * The classes go on the component itself, not on `:root`: a variable that reads
 * `--color-*` or `--style-*` takes their value where it is declared, so on
 * `:root` it would ignore a theme applied to part of the page.
 */
export function toCss(name: string, { base, variants = {} }: ComponentSpec): string {
  const parts = Object.entries(base).flatMap(([part, properties]) =>
    declarations(`${name}-${toKebabCase(part)}`, properties)
  )
  const options = Object.entries(variants).flatMap(([variant, values]) =>
    Object.entries(values).map(([option, properties]) =>
      rule(option, declarations(`${name}-${toKebabCase(variant)}`, properties))
    )
  )

  return [
    `/* Generated from packages/specs. To change it, edit the spec and run \`pnpm generate:specs\`. */\n`,
    ...(parts.length > 0 ? [rule('base', parts)] : []),
    ...options
  ].join('\n')
}
