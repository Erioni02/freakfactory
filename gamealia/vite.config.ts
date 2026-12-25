import { defineConfig } from 'vite';
import { join } from 'node:path';

/* Gamealia build: everything loads from this build (relative URLs, works offline).
   The only remote script is https://gamealia.app/sdk/v1.js, loaded in index.html. */

export default defineConfig({
  root: join(__dirname),
  base: './',
  build: {
    outDir: join(__dirname, 'dist'),
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: (id: string) => (id.includes('node_modules/phaser') ? 'phaser' : undefined),
      },
    },
  },
  server: { host: '127.0.0.1' },
});
