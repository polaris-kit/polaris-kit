import type { ThemeMode } from '@polaris-kit/themes'

/** A chosen mode, or `system` to follow the operating system. */
export type ColorMode = ThemeMode | 'system'

/** `localStorage` key that `ColorModeScript` and `useColorMode` use by default. */
export const defaultColorModeStorageKey = 'polaris-color-mode'

/** Attribute on `<html>` that holds the resolved mode, `light` or `dark`. */
export const colorModeAttribute = 'data-color-mode'

export function isColorMode(value: unknown): value is ColorMode {
  return value === 'light' || value === 'dark' || value === 'system'
}
