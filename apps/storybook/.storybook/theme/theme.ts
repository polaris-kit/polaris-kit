import { create } from 'storybook/theming'
import { darkTheme as PolarisDarkTheme, lightTheme as PolarisLightTheme } from '@polaris-kit/themes'

// Storybook renders brandTitle as HTML when brandImage is not set.
// The mark switches its own colour with prefers-color-scheme.
// The mark drops 0.11em to sit on the middle of the lowercase wordmark, not of its line box.
const shared = {
  brandTitle:
    '<span style="display:inline-flex;align-items:center;gap:8px"><img src="./brand/mark-compact.svg" width="24" height="24" alt="" style="position:relative;top:2px" /><span style="font-family:\'Space Grotesk\',sans-serif;font-weight:600;font-size:20px;letter-spacing:-0.02em">polaris</span></span>',
  brandUrl: 'https://github.com/polaris-kit/polaris-kit'
}

export const darkTheme = create({
  ...shared,
  base: 'dark',
  // red.500: Storybook darkens it by 18% behind the white text of the selected item
  // (6:1), and it still reads as link text on the dark background (5.3:1).
  colorPrimary: '#EF4444',
  colorSecondary: '#EF4444',
  appBg: PolarisDarkTheme.colors.background,
  appContentBg: PolarisDarkTheme.colors.background,
  appBorderColor: PolarisDarkTheme.colors.border,
  textColor: PolarisDarkTheme.colors.foreground,
  barBg: PolarisDarkTheme.colors.background
})

export const lightTheme = create({
  ...shared,
  base: 'light',
  colorPrimary: '#B91C1C',
  colorSecondary: '#B91C1C',
  appBg: PolarisLightTheme.colors.background,
  appContentBg: PolarisLightTheme.colors.background,
  appBorderColor: PolarisLightTheme.colors.border,
  textColor: PolarisLightTheme.colors.foreground,
  barBg: PolarisLightTheme.colors.background
})
