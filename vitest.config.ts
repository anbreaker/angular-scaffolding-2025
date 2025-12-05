import angular from '@analogjs/vite-plugin-angular';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vitest/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [angular()],
  resolve: {
    alias: {
      '@assets': resolve(__dirname, './src/assets'),
      '@components': resolve(__dirname, './src/app/components'),
      '@core': resolve(__dirname, './src/app/core'),
      '@environments': resolve(__dirname, './src/environments'),
      '@i18n': resolve(__dirname, './src/i18n'),
      '@pages': resolve(__dirname, './src/app/pages'),
      '@shared': resolve(__dirname, './src/app/shared'),
      '@styles': resolve(__dirname, './src/styles'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.{test,spec}.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      exclude: ['node_modules/', 'src/test-setup.ts'],
    },
  },
  define: {
    'import.meta.vitest': undefined,
  },
});
