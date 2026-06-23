import * as React from 'react';
import { NumberField as BaseNumberField } from '@base-ui/react/number-field';
import styles from './NumberField.module.css';

export interface NumberFieldProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  onValueChange?: (value: number | null) => void;
  className?: string;
  id?: string;
}

export function NumberField({
  label,
  className,
  id,
  ...props
}: NumberFieldProps) {
  const fieldId = id ?? React.useId();

  return (
    <BaseNumberField.Root
      className={[styles.field, className].filter(Boolean).join(' ')}
      id={fieldId}
      {...props}
    >
      {label && (
        <BaseNumberField.ScrubArea>
          <label htmlFor={fieldId} className={styles.label} style={{ cursor: 'ns-resize' }}>
            {label}
          </label>
        </BaseNumberField.ScrubArea>
      )}
      <BaseNumberField.Group className={styles.group}>
        <BaseNumberField.Decrement className={`${styles.stepper} ${styles.decrement}`}>
          −
        </BaseNumberField.Decrement>
        <BaseNumberField.Input className={styles.input} />
        <BaseNumberField.Increment className={`${styles.stepper} ${styles.increment}`}>
          +
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}

NumberField.displayName = 'NumberField';
