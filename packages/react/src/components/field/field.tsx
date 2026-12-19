import * as React from 'react'
import styles from './field.module.css'

export interface FieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Visible label, linked to the control. */
  label: React.ReactNode
  /** Help text under the control. Hidden while `error` is set. */
  hint?: React.ReactNode
  /** Error message; also marks the control `aria-invalid`. */
  error?: React.ReactNode
  /** Adds a required marker to the label and `required` to the control. */
  required?: boolean
  /** A single form control: Input, Textarea, a native select… */
  children: React.ReactElement<React.InputHTMLAttributes<HTMLElement>>
}

/**
 * Label, help text and error message around one form control, wired for
 * assistive tech: the label points at the control and the control is
 * described by whichever message is showing.
 */
export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ label, hint, error, required, children, className, ...props }, ref) => {
    const autoId = React.useId()
    const id = children.props.id ?? `${autoId}-control`
    const messageId = `${autoId}-message`
    const message = error || hint

    const control = React.cloneElement(children, {
      id,
      required: required ?? children.props.required,
      'aria-invalid': error ? true : children.props['aria-invalid'],
      'aria-describedby':
        [children.props['aria-describedby'], message ? messageId : undefined]
          .filter(Boolean)
          .join(' ') || undefined
    })

    return (
      <div
        ref={ref}
        className={`${styles.field} ${error ? styles.invalid : ''} polaris-field ${className || ''}`.trim()}
        {...props}
      >
        <label className={styles.label} htmlFor={id}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
        {control}
        {message && (
          <p id={messageId} className={error ? styles.error : styles.hint}>
            {message}
          </p>
        )}
      </div>
    )
  }
)

Field.displayName = 'Field'
