/** Navigation constants */

import type { NavItem } from '../components/types';

export const NAV_ITEMS: NavItem[] = [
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

export const NAV_SECTIONS = {
  navigation: { label: 'Навігація', order: 1 },
  account: { label: 'Акаунт', order: 2 },
  tools: { label: 'Інструменти', order: 3 },
} as const;