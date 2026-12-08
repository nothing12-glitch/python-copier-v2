/** Sidebar navigation component */
import type { NavItem } from './types';
export interface SidebarProps {
    navItems?: NavItem[];
    sections?: Record<string, {
        label: string;
        order: number;
    }>;
    isCollapsed?: boolean;
    onToggle?: () => void;
}
export declare function Sidebar(props: SidebarProps): import("preact").JSX.Element;
export default Sidebar;
//# sourceMappingURL=Sidebar.d.ts.map