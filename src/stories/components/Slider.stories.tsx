import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from '../../components/Slider';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  args: {
    label: 'Opacity',
    defaultValue: 60,
    min: 0,
    max: 100,
    step: 1,
    showOutput: true,
    disabled: false,
  },
  argTypes: {
    label:      { control: 'text' },
    min:        { control: 'number' },
    max:        { control: 'number' },
    step:       { control: 'number' },
    showOutput: { control: 'boolean' },
    disabled:   { control: 'boolean' },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Single-value and range slider built on Base UI `Slider`. The filled track uses the near-black accent; the thumb highlights in the indigo accent when dragging.',
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: '400px' }}><Story /></div>],
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {};

export const Range: Story = {
  args: { label: 'Price range', defaultValue: [20, 80], min: 0, max: 100 },
};

export const WithStep: Story = {
  name: 'Step = 10',
  args: { label: 'Percentage', defaultValue: 50, step: 10 },
};

export const NoOutput: Story = {
  name: 'No output value',
  args: { showOutput: false },
};

export const Disabled: Story = {
  args: { disabled: true, label: 'Read only' },
};
