import * as React from 'react'
import styles from './eyebrow.module.css'

export interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** A small square before the text, as on mateusneiva.com. */
  marker?: boolean
  as?: React.ElementType
}

/**
 * The short uppercase label above a heading. Font, weight, tracking and
 * color come from the style (`--style-eyebrow-*`): brutal sets IBM Plex
 * Mono in the primary color.
 */
export const Eyebrow = React.forwardRef<HTMLParagraphElement, EyebrowProps>(
  ({ marker, as: Tag = 'p', className, children, ...props }, ref) => {
    return (
      <Tag
        ref={ref}
        className={`${styles.eyebrow} polaris-eyebrow ${className || ''}`.trim()}
        {...props}
      >
        {marker && <span className={styles.marker} aria-hidden="true" />}
        {children}
      </Tag>
    )
  }
)

Eyebrow.displayName = 'Eyebrow'
