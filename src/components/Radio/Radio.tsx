import * as React from 'react';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import styles from './Radio.module.css';

// ---------------------------------------------------------------------------
// RadioGroup
// ---------------------------------------------------------------------------

export interface RadioGroupProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  disabled?: boolean;
  name?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function RadioGroup({
  label,
  orientation = 'vertical',
  className,
  children,
  ...props
}: RadioGroupProps) {
  return (
    <div>
      {label && <div className={styles.groupLabel}>{label}</div>}
      <BaseRadioGroup
        className={[styles.group, className].filter(Boolean).join(' ')}
        data-orientation={orientation}
        {...props}
      >
        {children}
      </BaseRadioGroup>
    </div>
  );
}

RadioGroup.displayName = 'RadioGroup';

// ---------------------------------------------------------------------------
// RadioItem
// ---------------------------------------------------------------------------

export interface RadioItemProps {
  value: string;
  label?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export function RadioItem({ value, label, disabled, className, id }: RadioItemProps) {
  const itemId = id ?? React.useId();

  return (
    <span className={[styles.item, className].filter(Boolean).join(' ')}>
      <BaseRadio.Root
        value={value}
        disabled={disabled}
        className={styles.control}
        id={itemId}
      >
        <BaseRadio.Indicator className={styles.indicator} />
      </BaseRadio.Root>
      {label && (
        <label htmlFor={itemId} className={styles.label} style={{ cursor: 'pointer' }}>
          {label}
        </label>
      )}
    </span>
  );
}

RadioItem.displayName = 'RadioItem';
