/** i18n manager with compiled messages */

import { signal } from '@preact/signals';
import type { I18nManager } from './types';

type Messages = Record<string, string>;
type LocaleMessages = Record<string, Messages>;

const localeCache = new Map<string, Messages>();
let currentLocale = 'uk';
let currentMessages: Messages = {};
let availableLocales: string[] = ['uk', 'en', 'tr', 'de', 'pl', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'cs', 'hu', 'ro', 'el', 'id', 'hi', 'zh', 'ja', 'ko'];

function interpolate(template: string, params: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(params[key] ?? `{${key}}`));
}

function parseRich(template: string, params: Record<string, string | number> = {}) {
  const parts: Array<{ key: string; value: string }> = [];
  let text = template;
  let match;
  const regex = /\{(\w+)\}/g;
  let lastIndex = 0;

  while ((match = regex.exec(template)) !== null) {
    const key = match[1];
    const value = String(params[key] ?? `{${key}}`);
    if (match.index > lastIndex) {
      parts.push({ key: '', value: template.slice(lastIndex, match.index) });
    }
    parts.push({ key, value });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < template.length) {
    parts.push({ key: '', value: template.slice(lastIndex) });
  }
  text = interpolate(template, params);
  return { text, parts };
}

async function loadLocale(locale: string): Promise<Messages> {
  if (localeCache.has(locale)) return localeCache.get(locale)!;

  try {
    // In production, these would be preloaded by Vite
    const response = await fetch(`/locales/${locale}.json`);
    if (!response.ok) throw new Error(`Failed to load ${locale}`);
    const messages = await response.json();
    localeCache.set(locale, messages);
    return messages;
  } catch {
    // Fallback to English
    if (locale !== 'en') return loadLocale('en');
    return {};
  }
}

export const i18nManager = signal<I18nManager>({
  locale: 'uk',
  messages: {},
  availableLocales: [],
  isReady: false,
  setLocale: async () => {},
  t: (key) => key,
  tRich: (key) => ({ text: key, parts: [] }),
});

export async function initI18n(defaultLocale = 'uk'): Promise<void> {
  currentLocale = defaultLocale;
  currentMessages = await loadLocale(defaultLocale);

  i18nManager.value = {
    locale: currentLocale,
    messages: currentMessages,
    availableLocales,
    isReady: true,
    setLocale: async (locale: string) => {
      const messages = await loadLocale(locale);
      currentLocale = locale;
      currentMessages = messages;
      i18nManager.value = { ...i18nManager.value, locale, messages };
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('language', locale);
      }
      if (typeof document !== 'undefined') {
        document.documentElement.lang = locale;
      }
    },
    t: (key: string, params?: Record<string, string | number>) => {
      const template = currentMessages[key] || key;
      return interpolate(template, params || {});
    },
    tRich: (key: string, params?: Record<string, string | number>) => {
      const template = currentMessages[key] || key;
      return parseRich(template, params);
    },
  };
}

// React/Preact hook for components
export function useI18n() {
  const i18n = i18nManager.value;
  return {
    t: i18n.t,
    tRich: i18n.tRich,
    locale: i18n.locale,
    setLocale: i18n.setLocale,
    isReady: i18n.isReady,
  };
}

// Helper for extracting messages from source (build-time)
export function extractMessages(source: string): string[] {
  const keys = new Set<string>();
  const patterns = [
    /t\(['"`]([^'"`]+)['"`]\)/g,
    /tRich\(['"`]([^'"`]+)['"`]\)/g,
    /i18n\.t\(['"`]([^'"`]+)['"`]\)/g,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(source)) !== null) {
      keys.add(match[1]);
    }
  }
  return Array.from(keys);
}