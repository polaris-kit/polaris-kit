import { describe, expect, it } from 'vitest'

import * as Polaris from './index'

describe('package entry', () => {
  it.each([
    'Button',
    'Link',
    'Heading',
    'Text',
    'Eyebrow',
    'Card',
    'Tag',
    'Field',
    'Input',
    'Textarea',
    'Checkbox',
    'Radio',
    'Switch',
    'Spinner',
    'Icon',
    'PolarisProvider',
    'ColorModeScript',
    'useColorMode'
  ])('exports %s', (name) => {
    expect(Polaris).toHaveProperty(name)
  })
})
