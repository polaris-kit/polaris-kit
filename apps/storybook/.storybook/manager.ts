import { addons } from 'storybook/manager-api'
import { darkTheme, lightTheme } from './theme/theme'

// The brand mark follows prefers-color-scheme, so the sidebar does too.
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

addons.setConfig({
  theme: prefersDark ? darkTheme : lightTheme
})
