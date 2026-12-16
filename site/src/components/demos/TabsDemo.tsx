import * as React from 'react';
import { Tabs } from '@ds/components/Tabs';

export function TabsDemo() {
  return (
    <Tabs
      items={[
        {
          value: 'overview',
          label: 'Overview',
          content: (
            <p style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-md)', lineHeight: 'var(--mw-line-height-body)', opacity: 0.75 }}>
              The M/W Design System is a component library built from the visual language
              of mattweinberg.co — Instrument Serif headings, Almarai body type, and an
              indigo-blue accent palette.
            </p>
          ),
        },
        {
          value: 'tokens',
          label: 'Tokens',
          content: (
            <p style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-md)', lineHeight: 'var(--mw-line-height-body)', opacity: 0.75 }}>
              42 CSS custom properties and matching TypeScript exports cover color, spacing,
              typography, border radius, animation, and z-index. Every component property
              is bound to a token — no hardcoded values anywhere.
            </p>
          ),
        },
        {
          value: 'components',
          label: 'Components',
          content: (
            <p style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-md)', lineHeight: 'var(--mw-line-height-body)', opacity: 0.75 }}>
              12 components: Button, Input, Checkbox, Radio, Select, Accordion, Dialog,
              Tabs, Switch, Slider, Tooltip, NumberField. All built on Base UI for
              accessible primitives, styled with CSS Modules.
            </p>
          ),
        },
        {
          value: 'figma',
          label: 'Figma',
          content: (
            <p style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-md)', lineHeight: 'var(--mw-line-height-body)', opacity: 0.75 }}>
              The Figma file uses 4 variable collections (Primitives, Color, Spacing,
              Typography) with all 42 variables aliased and scoped, plus 7 text styles
              and 12 component sets with 70+ variants.
            </p>
          ),
        },
      ]}
    />
  );
}
