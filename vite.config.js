import { defineConfig } from 'vite';

// Relative base so the built dist/ can be served from any sub-path or opened
// from a plain static host. Everything is same-origin: no CDN, no remote fonts.
export default defineConfig({
  base: './',
  publicDir: 'public',
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1500,
  },
  worker: {
    format: 'es',
  },
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
