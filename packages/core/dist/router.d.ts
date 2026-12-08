/** Router implementation using Wouter */
import type { Router, RouteDefinition } from './types';
interface RouterImpl extends Router {
    navigate(path: string, options?: {
        replace?: boolean;
    }): void;
    subscribe(listener: (path: string) => void): () => void;
    getRoutes(): RouteDefinition[];
    registerRoute(route: RouteDefinition): void;
}
export declare function createRouter(base?: string): RouterImpl;
export declare const router: RouterImpl;
export declare function useRouter(): {
    location: string;
    navigate: (path: string, options?: {
        replace?: boolean;
    }) => void;
    routes: RouteDefinition[];
};
export declare function RouterProvider({ children, base }: {
    children: preact.ComponentChildren;
    base?: string;
}): import("preact").JSX.Element;
export declare function Routes(): import("preact").JSX.Element;
export declare function createRoutesElement(routes: RouteDefinition[]): import("preact").JSX.Element;
export {};
//# sourceMappingURL=router.d.ts.map