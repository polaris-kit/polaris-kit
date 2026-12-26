import * as Source from '@polaris-kit/core/tokens'
import { describe, expect, it } from 'vitest'

import * as Package from './index'

describe('@polaris-kit/tokens', () => {
  it('exposes the tokens of @polaris-kit/core', () => {
    expect({ ...Package }).toEqual({ ...Source })
  })
})
