import * as React from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import styles from './Checkbox.module.css';

export interface CheckboxProps {
  label?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  id?: string;
}

export function Checkbox({
  label,
  className,
  id,
  ...props
}: CheckboxProps) {
  const checkboxId = id ?? React.useId();

  return (
    <span className={[styles.root, className].filter(Boolean).join(' ')}>
      <BaseCheckbox.Root
        id={checkboxId}
        className={styles.control}
        {...props}
      >
        <BaseCheckbox.Indicator className={styles.indicator}>
          {/* checkmark */}
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden>
            <path
              d="M1 4l3 3 5-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {label && (
        <label htmlFor={checkboxId} className={styles.label} style={{ cursor: 'pointer' }}>
          {label}
        </label>
      )}
    </span>
  );
}

Checkbox.displayName = 'Checkbox';
