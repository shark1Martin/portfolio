import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://martinmakaveev.com',
  // GitHub Pages serves every page as a folder, so links end in a slash
  trailingSlash: 'always',
  // Astro 7 defaults to JSX-style whitespace, which glues inline elements
  // together ("Switch to the" + "Retro"); keep the HTML whitespace rules
  compressHTML: true,
  integrations: [sitemap()],
  devToolbar: { enabled: true },
  vite: {
    plugins: [tailwindcss()],
  },
});
