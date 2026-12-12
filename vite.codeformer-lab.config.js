import { defineConfig } from 'vite';

export default defineConfig({
  root: 'codeformer-lab',
  publicDir: 'public',
  base: './',
  build: {
    outDir: '../dist-codeformer-lab',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    sourcemap: false,
  },
});
