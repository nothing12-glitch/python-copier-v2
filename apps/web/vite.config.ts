import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import { resolve } from 'path';

const BASE = process.env.GITHUB_PAGES ? '/python-copier-v2/' : '/';

export default defineConfig({
  base: BASE,
  plugins: [
    preact(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'python-copier',
        short_name: 'PyCopier',
        description: 'Навчальний майданчик: Python, ігри, інструменти',
        theme_color: '#7c3aed',
        background_color: '#0f0f1a',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: BASE,
        start_url: BASE,
        icons: [
          { src: `${BASE}icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${BASE}icon-512.png`, sizes: '512x512', type: 'image/png' },
          { src: `${BASE}icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ],
        categories: ['education', 'utilities'],
        lang: 'uk',
        dir: 'ltr'
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,wasm}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/cdn\.pyodide\.org\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'pyodide-cache',
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] }
            }
          },
          {
            urlPattern: /^https:\/\/api\.python-copier.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 },
              networkTimeoutSeconds: 10
            }
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@python-copier/core': resolve(__dirname, '../../packages/core/src'),
      '@python-copier/ui': resolve(__dirname, '../../packages/ui/src'),
      '@python-copier/pyodide-bridge': resolve(__dirname, '../../packages/pyodide-bridge/src'),
      '@python-copier/i18n': resolve(__dirname, '../../packages/i18n/src'),
    },
  },
  build: {
    target: 'es2022',
    minify: 'esbuild',
    cssCodeSplit: true,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-preact': ['preact', '@preact/signals', 'wouter'],
          'vendor-pyodide': ['pyodide'],
          'vendor-monaco': ['monaco-editor'],
          'vendor-ui': ['@python-copier/ui'],
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (info) => {
          if (info.name?.endsWith('.css')) return 'assets/css/[name]-[hash].css';
          if (info.name?.match(/\.(woff2?|ttf|eot)$/)) return 'assets/fonts/[name]-[hash].[ext]';
          return 'assets/[ext]/[name]-[hash].[ext]';
        }
      }
    }
  },
  optimizeDeps: {
    include: ['preact', '@preact/signals', 'wouter', 'idb', 'monaco-editor']
  },
  server: {
    port: 3000,
    host: true,
    headers: {
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Cross-Origin-Opener-Policy': 'same-origin'
    }
  },
  worker: {
    format: 'es',
    plugins: () => [preact()]
  }
});