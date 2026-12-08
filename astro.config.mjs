import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://evghaze.github.io';
const base = process.env.BASE_PATH ?? '/sellcomply';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
});
