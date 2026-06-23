import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from '../../components/Select';

const roles = [
  { value: 'ds-lead', label: 'Design Systems Lead' },
  { value: 'sr-designer', label: 'Sr. Product Designer' },
  { value: 'ux-designer', label: 'UX Designer' },
  { value: 'ux-researcher', label: 'UX Researcher' },
  { value: 'pm', label: 'Product Manager' },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  args: {
    label: 'Role',
    placeholder: 'Choose a role…',
    options: roles,
  },
  argTypes: {
    label:       { control: 'text' },
    placeholder: { control: 'text' },
    disabled:    { control: 'boolean' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Dropdown select built on Base UI\'s `Select` primitives. Supports flat option lists and grouped options.',
      },
    },
  },
  decorators: [(Story) => <div style={{ width: '280px' }}><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const WithDefaultValue: Story = {
  name: 'Pre-selected value',
  args: { defaultValue: 'ds-lead' },
};

export const Grouped: Story = {
  args: {
    label: 'Company',
    placeholder: 'Select company…',
    options: undefined,
    groups: [
      {
        label: 'Current',
        options: [{ value: 'rakuten', label: 'Rakuten' }],
      },
      {
        label: 'Previous',
        options: [
          { value: 'angi', label: 'Angi' },
          { value: '17s', label: '17seconds' },
          { value: 'understood', label: 'Understood' },
          { value: 'lovesac', label: 'Lovesac' },
        ],
      },
    ],
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};
