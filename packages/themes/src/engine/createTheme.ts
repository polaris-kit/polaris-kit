/**
 * Polaris UI
 * Theme Engine - CSS Variables Generator
 */

/**
 * Flattens a nested theme object into CSS variables.
 */
function flattenTheme(obj: object, prefix = ''): Record<string, string> {
  const vars: Record<string, string> = {}

  for (const [key, value] of Object.entries(obj)) {
    if (value && typeof value === 'object') {
      Object.assign(vars, flattenTheme(value, `${prefix}${key}-`))
    } else {
      vars[`--${prefix}${key}`] = String(value)
    }
  }

  return vars
}

/**
 * Converts a theme object into CSS variables map.
 */
export function createTheme(theme: object) {
  return flattenTheme(theme)
}
