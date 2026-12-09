/** i18n manager with compiled messages */
import type { I18nManager } from './types';
export declare function setBaseUrl(url: string): void;
export declare const i18nManager: import("@preact/signals").Signal<I18nManager>;
export declare function initI18n(defaultLocale?: string): Promise<void>;
export declare function useI18n(): {
    t: (key: string, params?: Record<string, string | number>) => string;
    tRich: (key: string, params?: Record<string, string | number>) => {
        text: string;
        parts: Array<{
            key: string;
            value: string;
        }>;
    };
    locale: string;
    setLocale: (locale: string) => Promise<void>;
    isReady: boolean;
};
export declare function extractMessages(source: string): string[];
//# sourceMappingURL=i18n-manager.d.ts.map