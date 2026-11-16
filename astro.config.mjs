import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Change this to your real domain before deploying.
  site: 'https://freekit.example.com',

  // Keep HTML-aware whitespace handling (v7 defaults to JSX rules).
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()],
  },
});
