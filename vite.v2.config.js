import { defineConfig } from 'vite';

export default defineConfig({
  root: 'v2',
  publicDir: 'public',
  base: './',
  define: {
    'import.meta.env.VITE_V2_CANARY': JSON.stringify('0'),
  },
  build: {
    outDir: '../dist-v2',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    sourcemap: false,
  },
});
