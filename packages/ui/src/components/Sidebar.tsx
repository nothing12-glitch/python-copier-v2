/** Sidebar navigation component */

import { useSignal } from '@preact/signals';
import { Link, useLocation } from 'wouter';
import { rootStore, ui, useI18n } from '@python-copier/core';
import type { NavItem } from './types';

export interface SidebarProps {
  navItems?: NavItem[];
  sections?: Record<string, { label: string; order: number }>;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

type SectionConfig = Record<string, { label: string; order: number }>;

const DEFAULT_NAV_ITEMS: NavItem[] = [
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
} as const;

export function Sidebar(props: SidebarProps) {
  const { t } = useI18n();
  const [location] = useLocation();
  const navItems = props.navItems || DEFAULT_NAV_ITEMS;
  const sections = (props.sections || DEFAULT_SECTIONS) as SectionConfig;
  const isCollapsed = useSignal(props.isCollapsed || !ui.value.sidebarOpen);

  const toggleSidebar = () => {
    ui.value.toggleSidebar();
    isCollapsed.value = !ui.value.sidebarOpen;
    props.onToggle?.();
  };

  const sectionKeys = Object.keys(sections).sort((a, b) => sections[a].order - sections[b].order);

  return (
    <aside class="sidebar" aria-label={t('Навігація')}>
      <div class="sidebar-header">
        <Link href="/" class="logo" title={t('python-copier')}>
          <svg viewBox="0 0 32 32" class="logo-icon" aria-hidden="true">
            <rect x="2" y="2" width="28" height="28" rx="6" fill="var(--color-primary)" />
            <text x="16" y="22" text-anchor="middle" fill="white" font-size="16" font-weight="bold">🐍</text>
          </svg>
          {!isCollapsed.value && <span class="logo-text">python-copier</span>}
        </Link>
        <button
          class="sidebar-toggle"
          onClick={toggleSidebar}
          aria-label={isCollapsed.value ? t('Розгорнути меню') : t('Згорнути меню')}
          aria-expanded={!isCollapsed.value}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <nav class="sidebar-nav" role="navigation">
        {sectionKeys.map((sectionKey) => {
          const items = navItems.filter((item) => item.section === sectionKey);
          const section = sections[sectionKey];
          const visibleItems = items.filter((item) => {
            if (item.requiresAuth && !rootStore.auth.value.isLoggedIn) return false;
            return true;
          });

          if (visibleItems.length === 0) return null;

          return (
            <div key={sectionKey} class="nav-section">
              {!isCollapsed.value && (
                <div class="nav-section-title">{t(section.label)}</div>
              )}
              <ul class="nav-list" role="list">
                {visibleItems.map((item) => (
                  <li key={item.id} class="nav-item">
                    <Link
                      href={item.path}
                      class={`nav-link ${location === item.path ? 'active' : ''}`}
                      title={isCollapsed.value ? t(item.label) : undefined}
                      aria-current={location === item.path ? 'page' : undefined}
                    >
                      <span class="nav-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="24" height="24">
                          <use href={`/icons.svg#${item.icon}`} />
                        </svg>
                      </span>
                      {!isCollapsed.value && (
                        <>
                          <span class="nav-label">{t(item.label)}</span>
                          {item.badge && <span class="nav-badge">{item.badge}</span>}
                        </>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>

      <div class="sidebar-footer">
        {!isCollapsed.value && (
          <div class="user-preview" hidden={!rootStore.auth.value.isLoggedIn}>
            <Link href="/profile" class="user-link">
              <img src={rootStore.auth.value.user?.avatar || '/default-avatar.svg'} alt="" class="user-avatar" />
              <span class="user-name">{rootStore.auth.value.user?.displayName || t('Гість')}</span>
            </Link>
          </div>
        )}
        <div class="version-info" hidden={isCollapsed.value}>
          v2.0.0-dev
        </div>
      </div>

      <style jsx>{`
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
      `}</style>
    </aside>
  );
}

export default Sidebar;