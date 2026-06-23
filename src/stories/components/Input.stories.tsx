import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../../components/Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  args: {
    label: 'Full name',
    placeholder: 'Jane Doe',
    disabled: false,
  },
  argTypes: {
    label:       { control: 'text' },
    placeholder: { control: 'text' },
    description: { control: 'text' },
    error:       { control: 'text' },
    disabled:    { control: 'boolean' },
    type:        { control: 'select', options: ['text', 'email', 'password', 'number', 'tel', 'url'] },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Text input built on Base UI\'s `Field` + `Input` primitives. Supports label, description, and static error messages.',
      },
    },
  },
  decorators: [(Story) => <div style={{ width: '360px' }}><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithDescription: Story = {
  args: {
    label: 'Email',
    placeholder: 'jane@example.com',
    type: 'email',
    description: "We'll never share your email.",
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
    error: 'Must be at least 8 characters.',
  },
};

export const NoLabel: Story = {
  args: { label: undefined, placeholder: 'Search…' },
};

export const Disabled: Story = {
  args: { label: 'Read only', placeholder: 'Cannot edit', disabled: true },
};
