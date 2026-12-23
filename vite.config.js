import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative paths, so the site works under any repository name on GitHub Pages.
  base: './',
  plugins: [react()],
  // Three.js alone is over the default limit of 500 kB (about 200 kB once compressed).
  build: { chunkSizeWarningLimit: 900 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
});
