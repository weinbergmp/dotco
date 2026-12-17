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
    // Base UI lives in the repo-root node_modules (next to its own copy of React).
    // Bundle it through Vite during dev SSR so `dedupe` applies; otherwise Node
    // loads it natively, it pulls in the root React, and hooks break
    // ("Invalid hook call") against the site's React.
    ssr: {
      noExternal: ['@base-ui/react', '@base-ui/utils'],
    },
  },
});
