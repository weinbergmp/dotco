import * as React from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { SwitchRoot } from '@base-ui/react/switch';
import styles from './Switch.module.css';

export interface SwitchProps {
  label?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  onCheckedChange?: (checked: boolean, eventDetails: SwitchRoot.ChangeEventDetails) => void;
  className?: string;
  id?: string;
}

export function Switch({ label, className, id, ...props }: SwitchProps) {
  const switchId = id ?? React.useId();

  return (
    <span className={[styles.root, className].filter(Boolean).join(' ')}>
      <BaseSwitch.Root
        id={switchId}
        className={styles.track}
        {...props}
      >
        <BaseSwitch.Thumb className={styles.thumb} />
      </BaseSwitch.Root>
      {label && (
        <label htmlFor={switchId} className={styles.label} style={{ cursor: 'pointer' }}>
          {label}
        </label>
      )}
    </span>
  );
}

Switch.displayName = 'Switch';
