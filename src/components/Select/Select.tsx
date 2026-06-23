import * as React from 'react';
import { Select as BaseSelect } from '@base-ui/react/select';
import styles from './Select.module.css';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}

export interface SelectProps {
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  /** Called when the selected value changes */
  onValueChange?: (value: string | null) => void;
  options?: SelectOption[];
  groups?: SelectOptionGroup[];
  disabled?: boolean;
  required?: boolean;
  name?: string;
  className?: string;
  id?: string;
}

// ---------------------------------------------------------------------------
// Select
// ---------------------------------------------------------------------------

export function Select({
  label,
  placeholder = 'Select…',
  value,
  defaultValue,
  onValueChange,
  options,
  groups,
  disabled,
  required,
  name,
  className,
  id,
}: SelectProps) {
  const selectId = id ?? React.useId();

  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <BaseSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
        name={name}
        id={selectId}
      >
        <BaseSelect.Trigger className={styles.trigger}>
          <BaseSelect.Value placeholder={placeholder} />
          <BaseSelect.Icon className={styles.triggerIcon}>
            <ChevronDownIcon />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>

        <BaseSelect.Portal>
          <BaseSelect.Positioner sideOffset={4} className={styles.positioner}>
            <BaseSelect.Popup className={styles.popup}>
              {/* Flat option list — BaseSelect uses "Item" not "Option" */}
              {options?.map((opt) => (
                <BaseSelect.Item
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  className={styles.option}
                >
                  <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                </BaseSelect.Item>
              ))}

              {/* Grouped option list */}
              {groups?.map((group) => (
                <BaseSelect.Group key={group.label}>
                  <BaseSelect.GroupLabel className={styles.groupLabel}>
                    {group.label}
                  </BaseSelect.GroupLabel>
                  {group.options.map((opt) => (
                    <BaseSelect.Item
                      key={opt.value}
                      value={opt.value}
                      disabled={opt.disabled}
                      className={styles.option}
                    >
                      <BaseSelect.ItemText>{opt.label}</BaseSelect.ItemText>
                    </BaseSelect.Item>
                  ))}
                </BaseSelect.Group>
              ))}
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    </div>
  );
}

Select.displayName = 'Select';

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2 4l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
