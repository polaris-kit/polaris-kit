import * as Source from '@polaris-kit/core/themes'
import { describe, expect, it } from 'vitest'

import * as Package from './index'

describe('@polaris-kit/themes', () => {
  it('exposes the themes of @polaris-kit/core', () => {
    expect({ ...Package }).toEqual({ ...Source })
  })
})
