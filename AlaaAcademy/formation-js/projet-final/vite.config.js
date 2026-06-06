import { defineConfig } from 'vite';

export default defineConfig({
  base: '/veille-marche/', // pour GitHub Pages
  server: {
    port: 3000,
    open: true,
  },
});
