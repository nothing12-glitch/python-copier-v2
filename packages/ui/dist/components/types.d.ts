/** Shared UI component types */
export interface NavItem {
    id: string;
    label: string;
    icon: string;
    path: string;
    section: 'navigation' | 'account' | 'tools';
    badge?: string | number;
    children?: NavItem[];
    requiresAuth?: boolean;
    requiresPyodide?: boolean;
}
export interface Toast {
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    title: string;
    message?: string;
    duration?: number;
    action?: {
        label: string;
        handler: () => void;
    };
}
export interface User {
    id: string;
    handle: string;
    displayName: string;
    avatar: string;
    background: string;
    isCloud: boolean;
    createdAt: number;
    updatedAt: number;
}
//# sourceMappingURL=types.d.ts.map