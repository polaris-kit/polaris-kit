import * as Source from '@polaris-kit/themes'
import { describe, expect, it } from 'vitest'

import * as Themes from './themes'

describe('themes entry', () => {
  it('exposes the whole @polaris-kit/themes API', () => {
    expect(Object.keys(Themes).toSorted()).toEqual(Object.keys(Source).toSorted())
  })

  it('applies a theme through the re-exported engine', () => {
    Themes.applyTheme(Themes.darkTheme)

    expect(document.documentElement.style.getPropertyValue('--color-background')).toBe(
      Themes.darkTheme.colors.background
    )
  })
})
