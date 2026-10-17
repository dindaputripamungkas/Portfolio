import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL and BASE_PATH in GitHub Actions for a project Pages site.
export default defineConfig({
  site: process.env.SITE_URL || 'https://dindaputripamungkas.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
