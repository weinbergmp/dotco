import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import styles from './Accordion.module.css';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
  defaultOpen?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

// ---------------------------------------------------------------------------
// Accordion — a stack of independent Collapsible panels
// ---------------------------------------------------------------------------

export function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <AccordionItem key={item.id} item={item} />
      ))}
    </div>
  );
}

Accordion.displayName = 'Accordion';

function AccordionItem({ item }: { item: AccordionItem }) {
  return (
    <Collapsible.Root defaultOpen={item.defaultOpen} className={styles.item}>
      <Collapsible.Trigger className={styles.trigger}>
        {item.title}
        <span className={styles.triggerIcon} aria-hidden>
          <ChevronDownIcon />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel className={styles.panel}>
        <div className={styles.panelContent}>{item.content}</div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M3 5l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
