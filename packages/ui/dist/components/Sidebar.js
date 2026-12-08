import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
/** Sidebar navigation component */
import { useSignal } from '@preact/signals';
import { Link, useLocation } from 'wouter';
import { rootStore, ui, useI18n } from '@python-copier/core';
const DEFAULT_NAV_ITEMS = [
    // Navigation section
    { id: 'home', label: 'Головна', icon: 'home', path: '/', section: 'navigation' },
    { id: 'playground', label: 'Python', icon: 'code', path: '/python', section: 'navigation', requiresPyodide: true },
    { id: 'course', label: 'Курс', icon: 'school', path: '/course', section: 'navigation' },
    { id: 'tasks', label: 'Задачі', icon: 'assignment', path: '/tasks', section: 'navigation' },
    { id: 'daily', label: 'Щодня', icon: 'calendar_today', path: '/daily', section: 'navigation' },
    { id: 'modules', label: 'Магазинчик', icon: 'storefront', path: '/modules', section: 'navigation' },
    { id: 'games', label: 'Ігри', icon: 'sports_esports', path: '/games', section: 'navigation' },
    // Account section
    { id: 'profile', label: 'Профіль', icon: 'person', path: '/profile', section: 'account', requiresAuth: true },
    { id: 'achievements', label: 'Досягнення', icon: 'emoji_events', path: '/achievements', section: 'account' },
    { id: 'settings', label: 'Налаштування', icon: 'settings', path: '/settings', section: 'account' },
    // Tools section
    { id: 'tools', label: 'Інструменти', icon: 'build', path: '/tools', section: 'tools' },
    { id: 'help', label: 'Допомога', icon: 'help', path: '/help', section: 'tools' },
];
const DEFAULT_SECTIONS = {
    navigation: { label: 'Навігація', order: 1 },
    account: { label: 'Акаунт', order: 2 },
    tools: { label: 'Інструменти', order: 3 },
};
export function Sidebar(props) {
    const { t } = useI18n();
    const [location] = useLocation();
    const navItems = props.navItems || DEFAULT_NAV_ITEMS;
    const sections = (props.sections || DEFAULT_SECTIONS);
    const isCollapsed = useSignal(props.isCollapsed || !ui.value.sidebarOpen);
    const toggleSidebar = () => {
        ui.value.toggleSidebar();
        isCollapsed.value = !ui.value.sidebarOpen;
        props.onToggle?.();
    };
    const sectionKeys = Object.keys(sections).sort((a, b) => sections[a].order - sections[b].order);
    return (_jsxs("aside", { class: "sidebar", "aria-label": t('Навігація'), children: [_jsxs("div", { class: "sidebar-header", children: [_jsxs(Link, { href: "/", class: "logo", title: t('python-copier'), children: [_jsxs("svg", { viewBox: "0 0 32 32", class: "logo-icon", "aria-hidden": "true", children: [_jsx("rect", { x: "2", y: "2", width: "28", height: "28", rx: "6", fill: "var(--color-primary)" }), _jsx("text", { x: "16", y: "22", "text-anchor": "middle", fill: "white", "font-size": "16", "font-weight": "bold", children: "\uD83D\uDC0D" })] }), !isCollapsed.value && _jsx("span", { class: "logo-text", children: "python-copier" })] }), _jsx("button", { class: "sidebar-toggle", onClick: toggleSidebar, "aria-label": isCollapsed.value ? t('Розгорнути меню') : t('Згорнути меню'), "aria-expanded": !isCollapsed.value, children: _jsx("svg", { viewBox: "0 0 24 24", width: "20", height: "20", "aria-hidden": "true", children: _jsx("path", { d: "M3 12h18M3 6h18M3 18h18", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }) }) })] }), _jsx("nav", { class: "sidebar-nav", role: "navigation", children: sectionKeys.map((sectionKey) => {
                    const items = navItems.filter((item) => item.section === sectionKey);
                    const section = sections[sectionKey];
                    const visibleItems = items.filter((item) => {
                        if (item.requiresAuth && !rootStore.auth.value.isLoggedIn)
                            return false;
                        return true;
                    });
                    if (visibleItems.length === 0)
                        return null;
                    return (_jsxs("div", { class: "nav-section", children: [!isCollapsed.value && (_jsx("div", { class: "nav-section-title", children: t(section.label) })), _jsx("ul", { class: "nav-list", role: "list", children: visibleItems.map((item) => (_jsx("li", { class: "nav-item", children: _jsxs(Link, { href: item.path, class: `nav-link ${location === item.path ? 'active' : ''}`, title: isCollapsed.value ? t(item.label) : undefined, "aria-current": location === item.path ? 'page' : undefined, children: [_jsx("span", { class: "nav-icon", "aria-hidden": "true", children: _jsx("svg", { viewBox: "0 0 24 24", width: "24", height: "24", children: _jsx("use", { href: `/icons.svg#${item.icon}` }) }) }), !isCollapsed.value && (_jsxs(_Fragment, { children: [_jsx("span", { class: "nav-label", children: t(item.label) }), item.badge && _jsx("span", { class: "nav-badge", children: item.badge })] }))] }) }, item.id))) })] }, sectionKey));
                }) }), _jsxs("div", { class: "sidebar-footer", children: [!isCollapsed.value && (_jsx("div", { class: "user-preview", hidden: !rootStore.auth.value.isLoggedIn, children: _jsxs(Link, { href: "/profile", class: "user-link", children: [_jsx("img", { src: rootStore.auth.value.user?.avatar || '/default-avatar.svg', alt: "", class: "user-avatar" }), _jsx("span", { class: "user-name", children: rootStore.auth.value.user?.displayName || t('Гість') })] }) })), _jsx("div", { class: "version-info", hidden: isCollapsed.value, children: "v2.0.0-dev" })] }), _jsx("style", { jsx: true, children: `
        .sidebar {
          width: var(--sidebar-width, 260px);
          min-width: var(--sidebar-width, 260px);
          background: var(--color-bg-secondary);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          transition: width 0.3s ease, min-width 0.3s ease;
          z-index: 100;
        }
        .sidebar-collapsed .sidebar {
          width: var(--sidebar-collapsed-width, 72px);
          min-width: var(--sidebar-collapsed-width, 72px);
        }
        .sidebar-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }
        .logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          text-decoration: none;
          color: var(--color-text-primary);
        }
        .logo-text {
          font-weight: 600;
          font-size: var(--font-size-lg);
          white-space: nowrap;
          overflow: hidden;
        }
        .sidebar-toggle {
          margin-left: auto;
          padding: var(--space-1);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: background 0.2s;
        }
        .sidebar-toggle:hover {
          background: var(--color-bg-tertiary);
        }
        .sidebar-nav {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-3) 0;
        }
        .nav-section {
          margin-bottom: var(--space-4);
        }
        .nav-section-title {
          padding: 0 var(--space-4) var(--space-2);
          font-size: var(--font-size-xs);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-text-tertiary);
          white-space: nowrap;
          overflow: hidden;
        }
        .nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-item {
          margin: 0;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-2) var(--space-4);
          color: var(--color-text-secondary);
          text-decoration: none;
          border-radius: 0;
          transition: background 0.2s, color 0.2s;
          white-space: nowrap;
        }
        .nav-link:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .nav-link.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
          font-weight: 500;
        }
        .nav-icon {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
        }
        .nav-label {
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .nav-badge {
          font-size: var(--font-size-xs);
          padding: 0 var(--space-1);
          background: var(--color-primary);
          color: white;
          border-radius: var(--radius-full);
        }
        .sidebar-footer {
          padding: var(--space-4);
          border-top: 1px solid var(--color-border);
        }
        .user-preview {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2);
          margin-bottom: var(--space-2);
        }
        .user-link {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          text-decoration: none;
          color: var(--color-text-primary);
        }
        .user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        .user-name {
          font-size: var(--font-size-sm);
          font-weight: 500;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .version-info {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
          text-align: center;
        }
      ` })] }));
}
export default Sidebar;
