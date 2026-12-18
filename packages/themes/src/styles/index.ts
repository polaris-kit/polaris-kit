import type { Style, StyleName } from '../types'
import { standardStyle } from './standard'
import { softStyle } from './soft'
import { brutalStyle } from './brutal'
import { glassStyle } from './glass'
import { blockStyle } from './block'

export { createStyle } from './createStyle'
export { standardStyle, softStyle, brutalStyle, glassStyle, blockStyle }

/**
 * Every built-in style, keyed by name.
 */
export const styles: Record<StyleName, Style> = {
  standard: standardStyle,
  soft: softStyle,
  brutal: brutalStyle,
  glass: glassStyle,
  block: blockStyle
}
