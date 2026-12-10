import { useI18n } from '../../i18n';

export function LoadingFallback() {
  const { t } = useI18n();

  return (
    <div className="bg-background flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="gradient-primary mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
        </div>
        <p className="text-sm text-muted">{t('common.loading')}</p>
      </div>
    </div>
  );
}
