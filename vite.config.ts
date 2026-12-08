import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [preact()],
  resolve: {
    alias: {
      '@python-copier/core': resolve(__dirname, 'packages/core/src'),
      '@python-copier/ui': resolve(__dirname, 'packages/ui/src'),
      '@python-copier/pyodide-bridge': resolve(__dirname, 'packages/pyodide-bridge/src'),
      '@python-copier/i18n': resolve(__dirname, 'packages/i18n/src'),
      '@python-copier/testing': resolve(__dirname, 'packages/testing/src'),
    },
  },
  build: {
    target: 'es2022',
    modulePreload: {
      polyfill: false,
    },
  },
  optimizeDeps: {
    include: ['preact', '@preact/signals', 'wouter'],
    exclude: ['pyodide'],
  },
});