/** Application entry point */

import { render } from 'preact';
import { kernel } from './kernel/kernel';
import { RouterProvider } from '@python-copier/core';
import { rootStore } from '@python-copier/core';
import { eventBus } from '@python-copier/core';
import App from './App';
import './styles/global.css';

// Initialize kernel
await kernel.boot();

// Get router from kernel
const kernelCtx = kernel.getContext();
if (!kernelCtx) {
  throw new Error('Kernel failed to initialize');
}

// Render app
render(
  <RouterProvider>
    <App />
  </RouterProvider>,
  document.getElementById('app-root')!
);

// Global error handling
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
  eventBus.emit('toast:show', {
    type: 'error',
    title: 'Помилка',
    message: event.error?.message || 'Невідома помилка',
    duration: 10000,
  } as any);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled rejection:', event.reason);
  eventBus.emit('toast:show', {
    type: 'error',
    title: 'Помилка',
    message: event.reason?.message || 'Невідома помилка',
    duration: 10000,
  } as any);
});

// Expose for debugging
if (import.meta.env.DEV) {
  (window as any).__PYCOPIER__ = {
    kernel,
    store: rootStore,
    eventBus,
    pyodide: kernelCtx.pyodide,
  };
}

console.log('🐍 python-copier v2 initialized');