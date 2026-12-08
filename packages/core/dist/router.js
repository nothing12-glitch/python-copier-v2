import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { useLocation, Router as WouterRouter, Route, Switch } from 'wouter';
import { useEffect, useMemo } from 'preact/hooks';
const listeners = new Set();
const registeredRoutes = new Map();
function notifyListeners(path) {
    for (const listener of listeners) {
        listener(path);
    }
}
export function createRouter(base = '/') {
    return {
        navigate(path, options) {
            if (typeof window !== 'undefined') {
                if (options?.replace) {
                    window.history.replaceState(null, '', base + path);
                }
                else {
                    window.history.pushState(null, '', base + path);
                }
                notifyListeners(path);
            }
        },
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        getRoutes() {
            return Array.from(registeredRoutes.values());
        },
        registerRoute(route) {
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
        navigate: (path, options) => router.navigate(path, options),
        routes,
    };
}
export function RouterProvider({ children, base = '/' }) {
    const [location, navigate] = useLocation();
    useEffect(() => {
        const unsubscribe = router.subscribe((path) => {
            navigate(path, { replace: true });
        });
        return unsubscribe;
    }, [navigate]);
    return _jsx(WouterRouter, { base: base, children: children });
}
export function Routes() {
    const routes = router.getRoutes();
    return (_jsxs(Switch, { children: [routes.map((route) => (_jsx(Route, { path: route.path, component: async () => {
                    const mod = await route.component();
                    return _jsx(mod.default, {});
                } }, route.path))), _jsx(Route, { path: "*", children: _jsx(Redirect, { to: "/404" }) })] }));
}
function Redirect({ to }) {
    return null; // Handled by wouter's useLocation
}
export function createRoutesElement(routes) {
    return (_jsxs(Switch, { children: [routes.map((route) => (_jsx(Route, { path: route.path, component: async () => {
                    const mod = await route.component();
                    return _jsx(mod.default, {});
                } }, route.path))), _jsx(Route, { path: "*", children: _jsx(Redirect, { to: "/404" }) })] }));
}
