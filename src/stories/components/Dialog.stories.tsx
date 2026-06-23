import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog } from '../../components/Dialog';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

const meta: Meta = {
  title: 'Components/Dialog',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Modal dialog built on Base UI `Dialog`. Renders in a portal above the page, with an animated backdrop and popup. The close button is included by default.',
      },
    },
  },
};

export default meta;

export const Default: StoryObj = {
  render: () => (
    <Dialog
      trigger={<Button>Open dialog</Button>}
      title="Let's Chat"
      description="Feel free to reach out about talks, conferences, or just to say hi."
      footer={
        <>
          <Button variant="secondary">Cancel</Button>
          <Button>Send message</Button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Input label="Your name" placeholder="Jane Doe" />
        <Input label="Message" placeholder="Hi Matt, I wanted to…" />
      </div>
    </Dialog>
  ),
};

export const WithoutFooter: StoryObj = {
  name: 'Without footer',
  render: () => (
    <Dialog
      trigger={<Button variant="secondary">Open</Button>}
      title="Design Systems Lead"
      description="Spearheading and building AI tools for Rakuten's design system since 2025."
    >
      <p style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-md)', lineHeight: '1.4' }}>
        Previously built systems and features for Angi, 17seconds, Understood, and Lovesac.
      </p>
    </Dialog>
  ),
};

export const NoTitle: StoryObj = {
  name: 'No title',
  render: () => (
    <Dialog
      trigger={<Button variant="tertiary">Info</Button>}
      showClose
    >
      <p style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-md)', lineHeight: '1.4' }}>
        My best work (and the most fun I have as a designer) comes from empowering others
        to do their best work, building products for equity + inclusion.
      </p>
    </Dialog>
  ),
};
