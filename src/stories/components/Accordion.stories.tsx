import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from '../../components/Accordion';

const faqItems = [
  {
    id: 'q1',
    title: 'What does a design systems lead do?',
    content:
      'A design systems lead establishes and maintains the shared vocabulary, patterns, and tooling that allow product teams to build consistently and at speed.',
  },
  {
    id: 'q2',
    title: 'What tools power this system?',
    content:
      'Base UI provides the unstyled, accessible primitives. CSS Modules handle scoped styling. Tokens are defined in TypeScript and mirrored as CSS custom properties.',
  },
  {
    id: 'q3',
    title: 'Does this match the live site?',
    content:
      'Yes. These tokens and components are what mattweinberg.co is built from. Colors, type, and spacing live in TypeScript and CSS custom properties — not a reconstruction of an older site.',
    defaultOpen: true,
  },
  {
    id: 'q4',
    title: 'Can I use this with Tailwind or styled-components?',
    content:
      'Yes. The CSS custom properties (--mw-*) are global and can be used in any styling solution. The TypeScript token file exports all values as typed constants.',
  },
];

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  args: { items: faqItems },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Exclusive accordion built on Base UI `Collapsible`. Opening a panel closes the others. Pass `multiple` to allow several open at once.',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: '640px' }}><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {};

export const AllClosed: Story = {
  args: {
    items: faqItems.map((i) => ({ ...i, defaultOpen: false })),
  },
};

export const AllOpen: Story = {
  args: {
    multiple: true,
    items: faqItems.map((i) => ({ ...i, defaultOpen: true })),
  },
};
