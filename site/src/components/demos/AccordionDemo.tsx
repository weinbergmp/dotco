import * as React from 'react';
import { Accordion } from '@ds/components/Accordion';

const ITEMS = [
  {
    id: 'tokens',
    title: 'What are design tokens?',
    content:
      'Design tokens are the smallest units of a design system — named variables that store colors, spacing, typography, and other visual decisions. They create a shared vocabulary between design tools like Figma and production code.',
  },
  {
    id: 'components',
    title: 'How are components structured?',
    content:
      'Each component is built on Base UI (a headless, accessible React library), styled with CSS Modules that reference the design token CSS custom properties. This keeps accessibility, behavior, and visual styling cleanly separated.',
    defaultOpen: true,
  },
  {
    id: 'figma',
    title: 'Is there a matching Figma library?',
    content:
      'Yes — the Figma file mirrors all 42 variables (Primitives, Color, Spacing, Typography), 7 text styles, and 12 component sets with 70+ variants, all built to match the CSS tokens exactly.',
  },
  {
    id: 'storybook',
    title: 'Where can I see interactive docs?',
    content:
      'The Storybook docs are deployed alongside this site and show each component in isolation with live controls, accessibility tree, and prop table. See the GitHub link in the navigation.',
  },
];

export function AccordionDemo() {
  return <Accordion items={ITEMS} />;
}
