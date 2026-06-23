import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../components/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
      description: 'Visual style of the button',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size preset',
    },
    disabled: {
      control: 'boolean',
    },
    children: {
      control: 'text',
    },
    onClick: { action: 'clicked' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Three variants mirroring the site\u2019s button system: **primary** (solid pill), **secondary** (outline pill), and **tertiary** (ghost underline). All use the Almarai font.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary', children: "Let's Chat" } };

export const Secondary: Story = { args: { variant: 'secondary', children: 'More Work' } };

export const Tertiary: Story = { args: { variant: 'tertiary', children: 'View project →' } };

export const Small: Story = { args: { variant: 'primary', size: 'sm', children: 'Small' } };

export const Large: Story = { args: { variant: 'primary', size: 'lg', children: 'Large' } };

export const Disabled: Story = { args: { variant: 'primary', disabled: true, children: 'Disabled' } };

export const AllVariants: Story = {
  name: 'All variants',
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  name: 'All sizes',
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
