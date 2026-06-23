import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from '../../components/Tooltip';
import { Button } from '../../components/Button';

const meta: Meta = {
  title: 'Components/Tooltip',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Portal-rendered tooltip built on Base UI `Tooltip`. Dark near-black background with white text. Configurable side and delay.',
      },
    },
  },
};

export default meta;

export const Top: StoryObj = {
  render: () => (
    <Tooltip content="Design Systems Lead @ Rakuten">
      <Button variant="secondary">Hover me</Button>
    </Tooltip>
  ),
};

export const Bottom: StoryObj = {
  render: () => (
    <Tooltip content="mattweinberg.co" side="bottom">
      <Button variant="secondary">Bottom tooltip</Button>
    </Tooltip>
  ),
};

export const Left: StoryObj = {
  render: () => (
    <Tooltip content="View project" side="left">
      <Button variant="secondary">Left tooltip</Button>
    </Tooltip>
  ),
};

export const Right: StoryObj = {
  render: () => (
    <Tooltip content="Open link →" side="right">
      <Button variant="secondary">Right tooltip</Button>
    </Tooltip>
  ),
};

export const LongContent: StoryObj = {
  name: 'Long content',
  render: () => (
    <Tooltip
      content="My best work comes from empowering others to do their best work and finding ways to revive the Wild West joy of Web 1.0."
      side="top"
    >
      <Button>Hover for long tip</Button>
    </Tooltip>
  ),
};

export const OnTertiary: StoryObj = {
  name: 'On tertiary button',
  render: () => (
    <Tooltip content="New York, NY">
      <Button variant="tertiary">Location</Button>
    </Tooltip>
  ),
};
