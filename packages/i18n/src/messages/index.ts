/** i18n message exports */

import en from './en.json';
import uk from './uk.json';

export { en, uk };

// Re-export all messages
export const messages = {
  en,
  uk,
};

export type Locale = keyof typeof messages;
export type Messages = typeof en;