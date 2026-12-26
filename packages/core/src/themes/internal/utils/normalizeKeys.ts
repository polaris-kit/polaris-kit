import { toKebabCase } from './toKebabCase'

export function normalizeKeys<T>(tokens: Record<string, T>): Record<string, T> {
  const result: Record<string, T> = {}

  for (const [key, value] of Object.entries(tokens)) {
    result[toKebabCase(key)] = value
  }

  return result
}
