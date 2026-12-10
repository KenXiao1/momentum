import type { TranslationKey } from '../../i18n';

interface AccountModalLanguageSectionProps {
  language: 'en' | 'zh';
  setLanguage: (language: 'en' | 'zh') => void;
  t: (key: TranslationKey) => string;
}

export function AccountModalLanguageSection({
  language,
  setLanguage,
  t,
}: AccountModalLanguageSectionProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-line bg-surface-subtle p-4">
      <div>
        <h3 className="text-base font-medium text-ink">
          {t('settings.language.title')}
        </h3>
        <p className="text-xs text-muted">
          {t('settings.language.description')}
        </p>
      </div>
      <div
        className="flex items-center space-x-2"
        role="radiogroup"
        aria-label={t('settings.language.title')}
      >
        <button
          type="button"
          onClick={() => setLanguage('en')}
          className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition duration-200 ${
            language === 'en'
              ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
              : 'border-line bg-surface/80 text-body hover:bg-field'
          }`}
          aria-checked={language === 'en'}
          role="radio"
        >
          {t('language.english')}
        </button>
        <button
          type="button"
          onClick={() => setLanguage('zh')}
          className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition duration-200 ${
            language === 'zh'
              ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
              : 'border-line bg-surface/80 text-body hover:bg-field'
          }`}
          aria-checked={language === 'zh'}
          role="radio"
        >
          {t('language.chinese')}
        </button>
      </div>
    </div>
  );
}
