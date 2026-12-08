/** Router implementation using Wouter */

import { signal } from '@preact/signals';
import { useLocation, Router as WouterRouter, Route, Switch } from 'wouter';
import { useEffect, useMemo } from 'preact/hooks';
import type { Router, RouteDefinition } from './types';

interface RouterImpl extends Router {
  navigate(path: string, options?: { replace?: boolean }): void;
  subscribe(listener: (path: string) => void): () => void;
  getRoutes(): RouteDefinition[];
  registerRoute(route: RouteDefinition): void;
}

const listeners = new Set<(path: string) => void>();
const registeredRoutes = new Map<string, RouteDefinition>();

function notifyListeners(path: string) {
  for (const listener of listeners) {
    listener(path);
  }
}

export function createRouter(base = '/'): RouterImpl {
  return {
    navigate(path: string, options?: { replace?: boolean }) {
      if (typeof window !== 'undefined') {
        if (options?.replace) {
          window.history.replaceState(null, '', base + path);
        } else {
          window.history.pushState(null, '', base + path);
        }
        notifyListeners(path);
      }
    },

    subscribe(listener: (path: string) => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    getRoutes() {
      return Array.from(registeredRoutes.values());
    },

    registerRoute(route: RouteDefinition) {
      registeredRoutes.set(route.path, route);
    },
  };
}

export const router = createRouter();

export function useRouter() {
  const [location, navigate] = useLocation();
  const routes = useMemo(() => router.getRoutes(), []);

  return {
    location,
    navigate: (path: string, options?: { replace?: boolean }) => router.navigate(path, options),
    routes,
  };
}

export function RouterProvider({ children, base = '/' }: { children: preact.ComponentChildren; base?: string }) {
  const [location, navigate] = useLocation();

  useEffect(() => {
    const unsubscribe = router.subscribe((path) => {
      navigate(path, { replace: true });
    });
    return unsubscribe;
  }, [navigate]);

  return <WouterRouter base={base}>{children}</WouterRouter>;
}

export function Routes() {
  const routes = router.getRoutes();

  return (
    <Switch>
      {routes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          component={async () => {
            const mod = await route.component();
            return <mod.default />;
          }}
        />
      ))}
      <Route path="*"><Redirect to="/404" /></Route>
    </Switch>
  );
}

function Redirect({ to }: { to: string }) {
  return null; // Handled by wouter's useLocation
}

export function createRoutesElement(routes: RouteDefinition[]) {
  return (
    <Switch>
      {routes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          component={async () => {
            const mod = await route.component();
            return <mod.default />;
          }}
        />
      ))}
      <Route path="*"><Redirect to="/404" /></Route>
    </Switch>
  );
}