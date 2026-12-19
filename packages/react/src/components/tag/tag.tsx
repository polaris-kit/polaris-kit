import * as React from 'react'
import styles from './tag.module.css'

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md'
  /** Icon or logo before the text. */
  startContent?: React.ReactNode
}

/** A small mono label for technologies, categories and metadata. */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ size = 'md', startContent, className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`${styles.tag} ${styles[size]} polaris-tag ${className || ''}`.trim()}
        {...props}
      >
        {startContent && (
          <span className={styles.icon} aria-hidden="true">
            {startContent}
          </span>
        )}
        {children}
      </span>
    )
  }
)

Tag.displayName = 'Tag'
