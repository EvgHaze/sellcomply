import { defineConfig } from 'astro/config';

// GitHub Pages project site by default. When a custom domain is connected,
// set SITE_URL=https://sellcomply.eu and BASE_PATH=/ at build time.
const site = process.env.SITE_URL || 'https://evghaze.github.io';
const base = process.env.BASE_PATH ?? '/sellcomply';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: {
    assets: 'assets',
  },
});
