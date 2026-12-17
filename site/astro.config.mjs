import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'url';
import rehypeReveal from './src/plugins/rehype-reveal.mjs';

export default defineConfig({
  site: 'https://weinbergmp.github.io',
  base: '/dotco',
  integrations: [react(), mdx({ rehypePlugins: [rehypeReveal] }), sitemap()],
  vite: {
    resolve: {
      alias: {
        // @ds points at the design system source one level up
        '@ds': fileURLToPath(new URL('../src', import.meta.url)),
      },
      // Prevent duplicate React instances
      dedupe: ['react', 'react-dom'],
    },
  },
});
