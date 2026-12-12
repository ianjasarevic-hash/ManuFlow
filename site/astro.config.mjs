import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set SITE_URL to the real domain before launch.
  site: process.env.SITE_URL || 'https://example.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
