import * as React from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { TabsRoot } from '@base-ui/react/tabs';
import styles from './Tabs.module.css';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TabItem {
  value: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string | null, eventDetails: TabsRoot.ChangeEventDetails) => void;
  className?: string;
}

// ---------------------------------------------------------------------------
// Tabs
// ---------------------------------------------------------------------------

export function Tabs({ items, value, defaultValue, onValueChange, className }: TabsProps) {
  const firstValue = defaultValue ?? items[0]?.value;

  return (
    <BaseTabs.Root
      value={value}
      defaultValue={firstValue}
      onValueChange={onValueChange}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <BaseTabs.List className={styles.list}>
        {items.map((item) => (
          <BaseTabs.Tab
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={styles.tab}
          >
            {item.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>

      {items.map((item) => (
        <BaseTabs.Panel
          key={item.value}
          value={item.value}
          className={styles.panel}
        >
          {item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}

Tabs.displayName = 'Tabs';
