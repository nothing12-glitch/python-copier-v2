/** Main kernel - bootstraps the application */

import type { KernelContext, FeatureModule, RouteDefinition } from '@python-copier/core';
import { eventBus } from '@python-copier/core';
import { pluginRegistry } from '@python-copier/core';
import { rootStore } from '@python-copier/core';
import { pyodideManager } from '@python-copier/pyodide-bridge';
import { initI18n, i18nManager } from '@python-copier/core';
import { createRouter, router, RouterProvider, type Router } from '@python-copier/core';

class KernelImpl {
  private ctx: KernelContext | null = null;
  private features = new Map<string, FeatureModule>();
  private routes: RouteDefinition[] = [];
  private mounted = false;

  async boot(): Promise<void> {
    console.log('[Kernel] Booting...');

    // 1. Initialize core services (sync-first)
    await this.initCore();

    // 2. Register built-in features
    this.registerBuiltinFeatures();

    // 3. Build routes from features
    this.buildRoutes();

    // 4. Create router
    this.createRouter();

    // 5. Mount app shell
    this.mountAppShell();

    // 6. Initialize heavy features (async)
    this.initHeavyFeatures();

    console.log('[Kernel] Boot complete');
  }

  private async initCore(): Promise<void> {
    // Initialize i18n first (needed for UI)
    const savedLang = localStorage.getItem('language') || 'uk';
    await initI18n(savedLang);

    // Initialize auth from storage
    await this.restoreAuth();

    // Initialize theme
    this.initTheme();

    // Create kernel context (router will be set after createRouter)
    this.ctx = {
      router: router, // Use the core router instance
      store: rootStore,
      pyodide: pyodideManager,
      i18n: i18nManager.value,
      eventBus,
      plugins: pluginRegistry,
    };
  }

  private async restoreAuth(): Promise<void> {
    const { auth } = rootStore;
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('auth_user');

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        auth.value = { ...auth.value, user, isLoggedIn: true, token };
      } catch {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }
    }

    // Set up auth actions
    auth.value = {
      ...auth.value,
      login: async (creds) => {
        // TODO: Call API
        const user = { id: '1', handle: creds.handle, displayName: creds.handle, avatar: '', background: '', isCloud: false, createdAt: Date.now(), updatedAt: Date.now() };
        auth.value = { ...auth.value, user, isLoggedIn: true, token: 'local-token' };
        localStorage.setItem('auth_token', 'local-token');
        localStorage.setItem('auth_user', JSON.stringify(user));
        eventBus.emit('user:login', { user });
      },
      loginWithGitHub: (returnUrl) => {
        window.location.href = `/api/oauth/github/start?return=${encodeURIComponent(returnUrl || '/')}`;
      },
      logout: () => {
        auth.value = { ...auth.value, user: null, isLoggedIn: false, token: null };
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        eventBus.emit('user:logout', undefined);
      },
      adoptCloud: async () => false,
      restoreSession: async () => {},
    };
  }

  private initTheme(): void {
    const { ui } = rootStore;
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'auto' | null;
    if (savedTheme) {
      ui.value.setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      ui.value.setTheme('dark');
    }
  }

  private registerBuiltinFeatures(): void {
    // Features will be registered by importing them
    // This is a placeholder - actual features register themselves
  }

  registerFeature(module: FeatureModule): void {
    if (this.features.has(module.name)) {
      console.warn(`[Kernel] Feature "${module.name}" already registered`);
      return;
    }
    this.features.set(module.name, module);
    console.log(`[Kernel] Registered feature: ${module.name}`);
  }

  private buildRoutes(): void {
    this.routes = [
      { path: '/', component: () => import('../features/home/Home'), preload: true },
      { path: '/python', component: () => import('../features/playground/Playground'), guards: ['pyodide'] },
      { path: '/course', component: () => import('../features/course/Course'), guards: ['auth?'] },
      { path: '/tasks', component: () => import('../features/tasks/Tasks') },
      { path: '/daily', component: () => import('../features/daily/Daily') },
      { path: '/modules', component: () => import('../features/modules/Modules') },
      { path: '/games', component: () => import('../features/games/Games') },
      { path: '/profile', component: () => import('../features/profile/Profile'), guards: ['auth'] },
      { path: '/settings', component: () => import('../features/settings/Settings') },
      { path: '/achievements', component: () => import('../features/achievements/Achievements') },
      { path: '/tools', component: () => import('../features/tools/Tools') },
      { path: '/help', component: () => import('../features/help/Help') },
    ];

    // Add feature routes
    for (const feature of this.features.values()) {
      this.routes.push(...feature.routes);
    }

    // Register routes with the core router
    for (const route of this.routes) {
      router.registerRoute(route);
    }
  }

  private createRouter(): void {
    if (!this.ctx) throw new Error('Kernel context not initialized');

    // Router is already created in core, just update context
    this.ctx.router = router;
  }

  private mountAppShell(): void {
    if (this.mounted) return;

    const root = document.getElementById('app-root');
    if (!root) throw new Error('App root element not found');

    // Render will be done by Preact in main.tsx
    this.mounted = true;
  }

  private async initHeavyFeatures(): Promise<void> {
    if (!this.ctx) return;

    // Initialize Pyodide in background
    try {
      await pyodideManager.init({ preload: ['numpy', 'pandas', 'matplotlib', 'micropip'] });
    } catch (err) {
      console.error('[Kernel] Pyodide init failed:', err);
    }

    // Initialize feature modules
    for (const feature of this.features.values()) {
      try {
        await feature.init(this.ctx);
      } catch (err) {
        console.error(`[Kernel] Feature "${feature.name}" init failed:`, err);
      }
    }
  }

  getContext(): KernelContext | null {
    return this.ctx;
  }

  getRouter(): Router | null {
    return router;
  }
}

export const kernel = new KernelImpl();

// Export for use in main.tsx
export { KernelImpl as Kernel };
export { RouterProvider } from '@python-copier/core';