import { defineConfig } from 'vite';

export default defineConfig({
  root: 'v2',
  publicDir: 'public',
  base: './',
  build: {
    outDir: '../dist-v2',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    sourcemap: false,
  },
});
