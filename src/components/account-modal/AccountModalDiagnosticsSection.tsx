import type { TranslationKey } from '../../i18n';

interface Props {
  t: (key: TranslationKey) => string;
  busy: boolean;
  status: 'idle' | 'saved' | 'failed' | 'cleared';
  onExport: () => void;
  onClear: () => void;
}
export function AccountModalDiagnosticsSection({
  t,
  busy,
  status,
  onExport,
  onClear,
}: Props) {
  const statusText =
    status === 'saved'
      ? t('settings.diagnostics.saved')
      : status === 'failed'
        ? t('settings.diagnostics.failed')
        : status === 'cleared'
          ? t('settings.diagnostics.cleared')
          : '';
  return (
    <section className="space-y-3 rounded-2xl border border-line bg-surface-subtle p-4">
      <h3 className="text-base font-medium text-ink">
        {t('settings.diagnostics.title')}
      </h3>
      <p className="text-xs text-muted">
        {t('settings.diagnostics.description')}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={onExport}
          className="rounded-xl bg-primary-500 px-3 py-2 text-sm text-white disabled:opacity-50"
        >
          {t('settings.diagnostics.export')}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onClear}
          className="rounded-xl border border-line-strong px-3 py-2 text-sm text-body disabled:opacity-50"
        >
          {t('settings.diagnostics.clear')}
        </button>
      </div>
      <p role="status" className="text-xs text-body">
        {statusText}
      </p>
    </section>
  );
}
