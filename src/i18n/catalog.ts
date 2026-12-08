import type { Catalog, Language } from './translations';

/**
 * UI text per language, loaded on demand so a session downloads only the
 * language it shows. `main.tsx` loads the starting language before the first
 * render; switching languages loads the next one before switching.
 */
const loaders: Record<Language, () => Promise<Catalog>> = {
  en: () => import('./locales/en').then((module) => module.enTranslations),
  zh: () => import('./locales/zh').then((module) => module.zhTranslations),
};

const catalogs: Partial<Record<Language, Catalog>> = {};
const pending: Partial<Record<Language, Promise<void>>> = {};

export function loadLanguage(language: Language): Promise<void> {
  if (catalogs[language]) return Promise.resolve();
  pending[language] ??= loaders[language]().then(
    (catalog) => {
      catalogs[language] = catalog;
    },
    (error: unknown) => {
      // A failed chunk load may succeed on a later attempt.
      delete pending[language];
      throw error;
    },
  );
  return pending[language];
}

export function isLanguageLoaded(language: Language): boolean {
  return catalogs[language] !== undefined;
}

/** The loaded catalog for `language`, or undefined before it has loaded. */
export function getCatalog(language: Language): Catalog | undefined {
  return catalogs[language];
}
