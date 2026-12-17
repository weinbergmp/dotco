import type { Meta, StoryObj } from '@storybook/react-vite';
import { Reveal } from '../../components/Reveal';

const spacer = { height: '70vh' } as const;

const meta: Meta<typeof Reveal> = {
  title: 'Components/Reveal',
  component: Reveal,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Plays a one-time animation the first time an element scrolls into view. ' +
          'Presets: `rise` (fade + move up), `lines` (headings: words slide up line by line), `mask` (images: wipe + settle). ' +
          'Timing comes from the `--mw-motion-reveal-*` tokens. Respects `prefers-reduced-motion`, and content stays visible without JavaScript. ' +
          'Scroll down in the story to see each one.',
      },
    },
  },
  argTypes: {
    animation: { control: 'select', options: ['rise', 'lines', 'mask', 'none'] },
    delay: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof Reveal>;

export const Rise: Story = {
  args: { animation: 'rise' },
  render: (args) => (
    <div>
      <p>Scroll down ↓</p>
      <div style={spacer} />
      <Reveal {...args} as="p">
        This paragraph fades in while moving up 16px.
      </Reveal>
      <div style={spacer} />
    </div>
  ),
};

export const Lines: Story = {
  args: { animation: 'lines' },
  render: (args) => (
    <div>
      <p>Scroll down ↓</p>
      <div style={spacer} />
      <Reveal {...args} as="h3">
        Understanding the problem before we draw a single component
      </Reveal>
      <div style={spacer} />
    </div>
  ),
};

export const Mask: Story = {
  args: { animation: 'mask' },
  render: (args) => (
    <div>
      <p>Scroll down ↓</p>
      <div style={spacer} />
      <Reveal {...args}>
        <div
          style={{
            height: 320,
            background: 'var(--mw-surface-muted)',
            display: 'grid',
            placeItems: 'center',
            fontFamily: 'var(--mw-font-heading)',
            fontSize: '2rem',
          }}
        >
          An image would go here
        </div>
      </Reveal>
      <div style={spacer} />
    </div>
  ),
};

export const Cascade: Story = {
  name: 'Automatic stagger',
  render: () => (
    <div>
      <p>Scroll down ↓ — siblings that enter together are staggered automatically.</p>
      <div style={spacer} />
      <Reveal as="h3" animation="lines">A heading, then a few paragraphs</Reveal>
      <Reveal as="p">First paragraph.</Reveal>
      <Reveal as="p">Second paragraph, a beat later.</Reveal>
      <Reveal as="p">Third paragraph, a beat after that.</Reveal>
      <div style={spacer} />
    </div>
  ),
};
