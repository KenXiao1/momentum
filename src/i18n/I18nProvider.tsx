import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { Language } from './translations';
import { I18nContext, type I18nContextValue } from './context';
import { createTranslator } from './translate';
import { localPreferences } from '../utils/localPreferences';
import { detectBrowserLanguage } from '../utils/runtimeI18n';
import { logger } from '../utils/logger';
import { toError } from '../utils/errorMessage';
import { isLanguageLoaded, loadLanguage } from './catalog';

const getLocale = (language: Language): string => {
  return language === 'zh' ? 'zh-CN' : 'en-US';
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof localStorage === 'undefined') return detectBrowserLanguage();

    const stored = localPreferences.getLanguage();
    if (stored) return stored;
    return detectBrowserLanguage();
  });

  const setLanguage = useCallback((next: Language) => {
    const apply = () => {
      setLanguageState(next);
      localPreferences.setLanguage(next);
    };
    // Switch only once the language's text is available, so the UI never
    // shows untranslated keys; a loaded language switches at once.
    if (isLanguageLoaded(next)) {
      apply();
      return;
    }
    loadLanguage(next).then(apply, (error: unknown) => {
      logger.error(
        'I18N',
        'Failed to load language',
        { language: next },
        toError(error),
      );
    });
  }, []);

  const locale = useMemo(() => getLocale(language), [language]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = useMemo(() => createTranslator(language), [language]);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      locale,
      setLanguage,
      t,
    }),
    [language, locale, setLanguage, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
