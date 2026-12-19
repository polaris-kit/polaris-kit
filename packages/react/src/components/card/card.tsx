import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import styles from './card.module.css'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Render the child element (e.g. a link) as the card. */
  asChild?: boolean
  /** `none` drops the padding, for media that bleeds to the edges. */
  padding?: 'default' | 'none'
  /** Hover and focus feedback, for cards that are links or buttons. */
  interactive?: boolean
}

/**
 * A surface. Fill, stroke, radius, padding, blur and elevation all come
 * from the active style (`--style-surface*`).
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ asChild, padding = 'default', interactive, className, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div'

    return (
      <Comp
        ref={ref}
        className={[
          styles.card,
          padding === 'none' && styles.flush,
          interactive && styles.interactive,
          'polaris-card',
          className
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
    )
  }
)

Card.displayName = 'Card'
