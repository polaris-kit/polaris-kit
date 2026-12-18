import { useEffect } from 'react'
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
  styles
} from '@polaris-kit/themes'
import type { AccentName, StyleName } from '@polaris-kit/themes'

interface PolarisGlobals {
  theme?: 'light' | 'dark'
  style?: StyleName
  accent?: AccentName
}

export const ThemeDecorator: Decorator = (Story) => {
  const [{ theme, style, accent }] = useGlobals() as [PolarisGlobals, unknown]

  useEffect(() => {
    const mode = theme === 'dark' ? 'dark' : 'light'

    applyFoundationTokens()
    applyTheme(mode === 'dark' ? darkTheme : lightTheme)
    // Accent after the theme: applyTheme writes the theme's own primary.
    applyAccent(accents[accent ?? 'blue'], mode)
    applyStyle(styles[style ?? 'standard'])
  }, [theme, style, accent])

  return <Story />
}
