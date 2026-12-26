/**
 * Escapes the characters a CSS identifier can't hold, so `--space-0.5`
 * becomes `--space-0\.5`. The DOM accepts the raw name from
 * `setProperty`, but a stylesheet would drop the declaration.
 */
export function escapeName(name: string) {
  return name.replaceAll(/[^\w-]/gu, '\\$&')
}
