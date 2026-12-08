/** Core package - shared kernel functionality */
// Implementations
export { eventBus } from './event-bus';
export { pluginRegistry } from './plugin-registry';
export { rootStore, auth, ui, pyodide, season, course, tasks, modules, games, profile } from './store/root';
export { i18nManager, initI18n, useI18n, extractMessages } from './i18n-manager';
// Router exports - use .js extension for cross-package compatibility
export { router, createRouter, RouterProvider, Routes, useRouter, createRoutesElement } from './router.js';
export { pyodideManager, PyodideManagerImpl } from './pyodide-manager';
