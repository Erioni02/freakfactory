import { defineConfig } from 'vite';
import { join } from 'node:path';

/* Playgama build: everything loads from this build via relative URLs so it
   works offline. The only remote script is the Playgama Bridge SDK
   (https://bridge.playgama.com/v2/stable/playgama-bridge.js), loaded in
   index.html as the first script in <head>. playgama-bridge-config.json
   sits next to index.html and is loaded automatically by Bridge. */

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
