import { defineConfig } from 'vite';

// Served from https://<user>.github.io/theatre-of-war/
export default defineConfig({
  base: './',
  build: { outDir: 'dist', assetsInlineLimit: 0 },
});
