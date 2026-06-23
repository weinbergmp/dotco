import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from '../../components/Tabs';

const workItems = [
  {
    value: 'work',
    label: 'Work',
    content: (
      <ul style={{ fontFamily: 'var(--mw-font-body)', lineHeight: '1.6', paddingLeft: '1.25rem' }}>
        <li>Design Systems Lead @ Rakuten (2025– )</li>
        <li>Sr. Product Designer, Design Systems @ Angi (2022–2025)</li>
        <li>Sr. UX Designer, Design Systems @ 17seconds (2021–2022)</li>
        <li>Product Designer @ Understood (2019–2021)</li>
        <li>UX Architect @ Lovesac (2018–2019)</li>
      </ul>
    ),
  },
  {
    value: 'writing',
    label: 'Writing',
    content: (
      <ul style={{ fontFamily: 'var(--mw-font-body)', lineHeight: '1.6', paddingLeft: '1.25rem' }}>
        <li>Invisible Systems: What Makes Design Systems Run — UXHouse, 2021</li>
        <li>Designing for User Environments — UX Collective, 2019</li>
        <li>The Mindset That Helps Us Design for Everyone — Understood, 2020</li>
        <li>The Accessibility That's Often Overlooked — Understood, 2020</li>
      </ul>
    ),
  },
  {
    value: 'speaking',
    label: 'Speaking',
    content: (
      <ul style={{ fontFamily: 'var(--mw-font-body)', lineHeight: '1.6', paddingLeft: '1.25rem' }}>
        <li>Ep. 95: Empathy-First Approach to Evolving Design Systems — The Design Systems Podcast, 2024</li>
      </ul>
    ),
  },
];

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { items: workItems },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Keyboard-navigable tabs built on Base UI `Tabs`. The active tab is indicated by a bottom border in near-black. Tabs scroll horizontally on overflow.',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: '640px' }}><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {};

export const PreSelected: Story = {
  name: 'Pre-selected tab',
  args: { defaultValue: 'writing' },
};

export const WithDisabled: Story = {
  name: 'With disabled tab',
  args: {
    items: [
      { value: 'a', label: 'Active', content: 'Tab A content' },
      { value: 'b', label: 'Also active', content: 'Tab B content' },
      { value: 'c', label: 'Disabled', content: 'Never shown', disabled: true },
    ],
  },
};
