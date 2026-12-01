import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://martinmakaveev.com',
  // GitHub Pages serves every page as a folder, so links end in a slash
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: true },
  vite: {
    plugins: [tailwindcss()],
  },
});
