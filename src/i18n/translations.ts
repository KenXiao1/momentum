import type { enTranslations } from './locales/en';

export type Language = 'en' | 'zh';

/** The English catalog's type: its keys and its placeholder templates. */
export type EnglishCatalog = typeof enTranslations;
export type TranslationKey = keyof EnglishCatalog;
export type Catalog = Record<TranslationKey, string>;
