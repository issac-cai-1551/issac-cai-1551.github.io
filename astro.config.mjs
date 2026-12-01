// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://issac-cai-1551.github.io',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
