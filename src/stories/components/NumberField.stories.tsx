import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberField } from '../../components/NumberField';

const meta: Meta<typeof NumberField> = {
  title: 'Components/NumberField',
  component: NumberField,
  args: {
    label: 'Quantity',
    defaultValue: 1,
    min: 1,
    max: 99,
    step: 1,
    disabled: false,
  },
  argTypes: {
    label:        { control: 'text' },
    defaultValue: { control: 'number' },
    min:          { control: 'number' },
    max:          { control: 'number' },
    step:         { control: 'number' },
    disabled:     { control: 'boolean' },
    onValueChange: { action: 'value-change' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Number input with stepper buttons built on Base UI `NumberField`. The label supports drag-to-scrub interaction (cursor changes to ns-resize on hover).',
      },
    },
  },
  decorators: [(Story) => <div style={{ width: '200px' }}><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof NumberField>;

export const Default: Story = {};

export const Percentage: Story = {
  args: { label: 'Opacity', defaultValue: 100, min: 0, max: 100, step: 5 },
};

export const NoMin: Story = {
  name: 'No min / max',
  args: { label: 'Offset', defaultValue: 0, min: undefined, max: undefined },
};

export const Disabled: Story = {
  args: { disabled: true, label: 'Fixed value', defaultValue: 42 },
};
