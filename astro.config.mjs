import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data.ts';

export default defineConfig({
  site: site.url,
  integrations: [sitemap()],
});
