import type { Style, StyleName } from '../types'
import { standardStyle } from './standard'
import { softStyle } from './soft'
import { brutalStyle } from './brutal'
import { glassStyle } from './glass'
import { appStyle } from './app'
import { editorialStyle } from './editorial'
import { blockStyle } from './block'

export { createStyle } from './createStyle'
export { standardStyle, softStyle, brutalStyle, glassStyle, appStyle, editorialStyle, blockStyle }

/**
 * Every built-in style, keyed by name.
 */
export const styles: Record<StyleName, Style> = {
  standard: standardStyle,
  soft: softStyle,
  brutal: brutalStyle,
  glass: glassStyle,
  app: appStyle,
  editorial: editorialStyle,
  block: blockStyle
}
