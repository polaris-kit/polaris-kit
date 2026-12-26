// @vitest-environment node

import { buttonSpec, inputSpec, switchSpec, toCss } from '@polaris-kit/core/specs'
import { describe, expect, it } from 'vitest'

const specs = { button: buttonSpec, input: inputSpec, switch: switchSpec }

describe('generated CSS', () => {
  // `pnpm generate:specs` runs this test in update mode, which writes the files.
  it.each(Object.entries(specs))('of %s matches its spec', async (name, spec) => {
    await expect(toCss(name, spec)).toMatchFileSnapshot(`./${name}/${name}.generated.module.css`)
  })
})
