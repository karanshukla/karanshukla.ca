/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import { prerenderBlogPages } from './prerenderBlogPages';

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    ViteImageOptimizer({
      includePublic: false,
      jpg: { quality: 80 },
      jpeg: { quality: 80 },
    }),
    prerenderBlogPages(),
  ],
  base: '/',
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'build',
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/tests/setupTests.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/tests/**',
        'src/main.tsx',
        'src/vite-env.d.ts',
        'src/reportWebVitals.js',
        'src/components/AsherZoneContent.tsx',
        'src/modules/AsherZone.ts',
      ],
    },
  },
});
