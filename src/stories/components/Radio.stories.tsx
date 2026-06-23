import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup, RadioItem } from '../../components/Radio';

const meta: Meta = {
  title: 'Components/Radio',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'RadioGroup and RadioItem — built on Base UI\'s `RadioGroup` + `Radio` primitives. Supports vertical and horizontal orientation.',
      },
    },
  },
};

export default meta;

export const Vertical: StoryObj = {
  render: () => (
    <RadioGroup label="Preferred medium" defaultValue="ds">
      <RadioItem value="ds" label="Design Systems" />
      <RadioItem value="pd" label="Product Design" />
      <RadioItem value="research" label="UX Research" />
      <RadioItem value="disabled" label="Unavailable" disabled />
    </RadioGroup>
  ),
};

export const Horizontal: StoryObj = {
  render: () => (
    <RadioGroup label="Pick a size" defaultValue="md" orientation="horizontal">
      <RadioItem value="sm" label="Small" />
      <RadioItem value="md" label="Medium" />
      <RadioItem value="lg" label="Large" />
    </RadioGroup>
  ),
};

export const NoLabel: StoryObj = {
  name: 'No group label',
  render: () => (
    <RadioGroup defaultValue="a">
      <RadioItem value="a" label="Option A" />
      <RadioItem value="b" label="Option B" />
      <RadioItem value="c" label="Option C" />
    </RadioGroup>
  ),
};
