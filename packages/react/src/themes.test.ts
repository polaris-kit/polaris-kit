import * as Source from '@polaris-kit/core/themes'
import { describe, expect, it } from 'vitest'

import * as Themes from './themes'
import { applyTheme, darkTheme } from './themes'

describe('themes entry', () => {
  it('exposes the whole @polaris-kit/core/themes API', () => {
    expect(Object.keys(Themes).toSorted()).toEqual(Object.keys(Source).toSorted())
  })

  it('applies a theme through the re-exported engine', () => {
    applyTheme(darkTheme)

    expect(document.documentElement.style.getPropertyValue('--color-background')).toBe(
      darkTheme.colors.background
    )
  })
})
