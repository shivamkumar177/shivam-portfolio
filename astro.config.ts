import { defineConfig } from 'astro/config';
import { site } from './src/data/site';

export default defineConfig({
  site: site.url || undefined,
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
