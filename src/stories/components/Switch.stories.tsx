import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from '../../components/Switch';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  args: {
    label: 'Enable notifications',
    disabled: false,
    defaultChecked: false,
  },
  argTypes: {
    label:          { control: 'text' },
    disabled:       { control: 'boolean' },
    defaultChecked: { control: 'boolean' },
    onCheckedChange: { action: 'checked-change' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Toggle switch with an animated thumb. Track goes from gray (off) to near-black (on). Built on Base UI `Switch`.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {};

export const On: Story = { args: { defaultChecked: true, label: 'Dark mode' } };

export const Disabled: Story = { args: { disabled: true, label: 'Unavailable' } };

export const DisabledOn: Story = {
  name: 'Disabled + on',
  args: { disabled: true, defaultChecked: true, label: 'Locked on' },
};

export const Group: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Switch label="Dark mode" />
      <Switch label="Email notifications" defaultChecked />
      <Switch label="Analytics" defaultChecked />
      <Switch label="Beta features" />
    </div>
  ),
};
