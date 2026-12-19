import { useLayoutEffect } from 'react'
import { useGlobals } from 'storybook/preview-api'
import type { Decorator } from '@storybook/react-vite'

import {
  accents,
  applyAccent,
  applyFoundationTokens,
  applyStyle,
  applyTheme,
  darkTheme,
  lightTheme,
  paperDarkTheme,
  paperLightTheme,
  styles
} from '@polaris-kit/themes'
import type { AccentName, StyleName } from '@polaris-kit/themes'

interface PolarisGlobals {
  theme?: 'light' | 'dark' | 'paper-light' | 'paper-dark'
  style?: StyleName
  accent?: AccentName
}

export const ThemeDecorator: Decorator = (Story) => {
  const [{ theme, style, accent }] = useGlobals() as [PolarisGlobals, unknown]

  // Layout effect, not effect: the variables must land before the first
  // paint. Applied after it, every component transitions from the CSS
  // fallbacks to the real values, and snapshots catch it mid-way.
  useLayoutEffect(() => {
    const mode = theme?.endsWith('dark') ? 'dark' : 'light'
    const themes = {
      light: lightTheme,
      dark: darkTheme,
      'paper-light': paperLightTheme,
      'paper-dark': paperDarkTheme
    }

    applyFoundationTokens()
    applyTheme(themes[theme ?? 'light'])
    // Accent after the theme: applyTheme writes the theme's own primary.
    // Paper's own primary is the olive accent.
    applyAccent(accents[accent ?? 'blue'], mode)
    applyStyle(styles[style ?? 'standard'])
  }, [theme, style, accent])

  return <Story />
}
