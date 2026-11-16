import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Change this if you rename the Netlify site or add a custom domain.
  site: 'https://splendorous-stroopwafel-b03947.netlify.app',

  // Keep HTML-aware whitespace handling (v7 defaults to JSX rules).
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },
});
