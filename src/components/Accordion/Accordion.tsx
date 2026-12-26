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
  /** When true, panels open independently. Default is exclusive (one open at a time). */
  multiple?: boolean;
}

// ---------------------------------------------------------------------------
// Accordion — exclusive by default; pass multiple to allow several open
// ---------------------------------------------------------------------------

export function Accordion({ items, className, multiple = false }: AccordionProps) {
  const defaultOpenIds = items.filter((item) => item.defaultOpen).map((item) => item.id);
  const [openIds, setOpenIds] = React.useState<string[]>(() =>
    multiple ? defaultOpenIds : defaultOpenIds.slice(0, 1),
  );

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          open={openIds.includes(item.id)}
          onOpenChange={(nextOpen) => {
            setOpenIds((current) => {
              if (multiple) {
                return nextOpen
                  ? [...current, item.id]
                  : current.filter((id) => id !== item.id);
              }
              return nextOpen ? [item.id] : [];
            });
          }}
        />
      ))}
    </div>
  );
}

Accordion.displayName = 'Accordion';

function AccordionItem({
  item,
  open,
  onOpenChange,
}: {
  item: AccordionItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Collapsible.Root open={open} onOpenChange={onOpenChange} className={styles.item}>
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
    <svg viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M3 5l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
