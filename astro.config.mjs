import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://abhay-vinod.vercel.app',
  integrations: [sitemap()],
  prefetch: true,

  build: {
    inlineStylesheets: 'auto',
  },
});
