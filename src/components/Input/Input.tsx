import * as React from 'react';
import { Field } from '@base-ui/react/field';
import { Input as BaseInput } from '@base-ui/react/input';
import styles from './Input.module.css';

export interface InputProps extends React.ComponentPropsWithoutRef<'input'> {
  label?: string;
  description?: string;
  /** Static error message shown beneath the input */
  error?: string;
  /**
   * Field-level validation function.
   * Return a string (error message) or null.
   */
  validate?: (value: unknown, formValues: Record<string, unknown>) => string | string[] | null | Promise<string | string[] | null>;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, description, error, validate, id, className, ...props }, ref) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const inputId = id ?? React.useId();

    return (
      <Field.Root className={styles.field} validate={validate}>
        {label && (
          <Field.Label htmlFor={inputId} className={styles.label}>
            {label}
          </Field.Label>
        )}
        <BaseInput
          ref={ref}
          id={inputId}
          className={[styles.input, className].filter(Boolean).join(' ')}
          {...props}
        />
        {description && (
          <Field.Description className={styles.description}>
            {description}
          </Field.Description>
        )}
        {/* Static error prop — shown unconditionally */}
        {error && (
          <div className={styles.error} role="alert">
            {error}
          </div>
        )}
        {/* Validation-driven error from validate prop — shown by Field */}
        {!error && validate && (
          <Field.Error className={styles.error} />
        )}
      </Field.Root>
    );
  },
);

Input.displayName = 'Input';
