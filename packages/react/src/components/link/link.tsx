import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import styles from './link.module.css'

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Render the child (e.g. Next.js `Link`) with these styles. */
  asChild?: boolean
  /** `hover`: the underline grows from the left on hover and focus. */
  underline?: 'hover' | 'always' | 'none'
  /** `primary` uses the accent; `inherit` keeps the surrounding text color. */
  tone?: 'primary' | 'inherit'
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ asChild, underline = 'hover', tone = 'primary', className, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a'

    return (
      <Comp
        ref={ref}
        className={[styles.link, styles[underline], styles[tone], 'polaris-link', className]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
    )
  }
)

Link.displayName = 'Link'
