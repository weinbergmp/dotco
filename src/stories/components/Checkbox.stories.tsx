import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../../components/Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: {
    label: 'Remember me',
    disabled: false,
    defaultChecked: false,
  },
  argTypes: {
    label:          { control: 'text' },
    disabled:       { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Accessible checkbox with custom SVG checkmark indicator, styled to the M/W palette.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {};

export const Checked: Story = {
  args: { label: 'Notifications enabled', defaultChecked: true },
};

export const Disabled: Story = {
  args: { label: 'Cannot change', disabled: true },
};

export const DisabledChecked: Story = {
  name: 'Disabled + checked',
  args: { label: 'Locked on', disabled: true, defaultChecked: true },
};

export const Group: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <Checkbox label="Design Systems" defaultChecked />
      <Checkbox label="Product Design" defaultChecked />
      <Checkbox label="UX Research" />
      <Checkbox label="Frontend Engineering" />
    </div>
  ),
};
