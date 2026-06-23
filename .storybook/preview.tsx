import type { Preview } from '@storybook/react-vite';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'white',
      values: [
        { name: 'white', value: 'hsl(0, 0%, 100%)' },
        { name: 'light gray', value: 'hsl(0, 0%, 87%)' },
        { name: 'near-black', value: 'hsl(0, 2%, 13%)' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      toc: true,
    },
  },
};

export default preview;
