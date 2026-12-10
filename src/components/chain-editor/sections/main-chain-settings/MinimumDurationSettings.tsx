import { type Translator } from '../../../../i18n';
import { Hourglass } from 'lucide-react';
import type { ChainEditorFormModel } from '../../hooks/useChainEditorForm';
import { DURATION_PRESETS } from '../../constants';

export function MinimumDurationSettings({
  form,
  t: t,
}: {
  form: ChainEditorFormModel;
  t: Translator;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-muted">
        {t(
          'chainEditor.mainChainSettings.minimumDurationSettings.whenEnabledThisTaskWillNotCountDownIn',
        )}
      </p>
      <details className="rounded-2xl border border-line/70 bg-surface-subtle/70 p-3">
        <summary
          aria-label={t(
            'chainEditor.mainChainSettings.minimumDurationSettings.minimumDuration',
          )}
          className="cursor-pointer text-sm text-ink"
        >
          <span className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <Hourglass
                className="text-primary-500"
                size={16}
                aria-hidden="true"
              />
              <span className="font-medium">
                {t(
                  'chainEditor.mainChainSettings.minimumDurationSettings.minimumDuration',
                )}
              </span>
            </span>
            <span className="text-xs text-gray-500 dark:text-slate-300">
              {form.minimumDuration > 0
                ? t(
                    'chainEditor.mainChainSettings.minimumDurationSettings.formMinimumDurationMin',
                    { formMinimumDuration: form.minimumDuration },
                  )
                : t(
                    'chainEditor.mainChainSettings.minimumDurationSettings.notSet',
                  )}
            </span>
          </span>
        </summary>
        <div className="mt-3 space-y-3">
          <div className="flex flex-wrap gap-2">
            {DURATION_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  form.setMinimumDuration(preset);
                  form.setIsCustomMinimumDuration(false);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs transition duration-200 ${
                  form.minimumDuration === preset &&
                  !form.isCustomMinimumDuration
                    ? 'bg-primary-500 text-white shadow-xs'
                    : 'border border-line/60 bg-surface/70 text-body hover:bg-primary-50 dark:hover:bg-primary-900/30'
                }`}
              >
                {t('chainEditor.auxiliaryChainSettingsSection.presetMin', {
                  preset: preset,
                })}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="custom-minimum-duration" className="sr-only">
              {t(
                'chainEditor.mainChainSettings.minimumDurationSettings.customMinutes',
              )}
            </label>
            <input
              id="custom-minimum-duration"
              name="customMinimumDuration"
              aria-label={t(
                'chainEditor.mainChainSettings.minimumDurationSettings.customMinutes',
              )}
              type="number"
              min="1"
              max="480"
              step="1"
              value={form.isCustomMinimumDuration ? form.minimumDuration : ''}
              onChange={(event) => {
                const value = Number.parseInt(event.target.value);
                if (Number.isFinite(value) && value > 0) {
                  form.setMinimumDuration(value);
                  form.setIsCustomMinimumDuration(true);
                }
              }}
              placeholder={t(
                'chainEditor.mainChainSettings.minimumDurationSettings.customMinutes',
              )}
              className="flex-1 rounded-2xl border border-line bg-surface/70 px-4 py-2.5 text-ink placeholder-faint transition duration-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden"
            />
            <button
              type="button"
              onClick={() => {
                form.setMinimumDuration(0);
                form.setIsCustomMinimumDuration(false);
              }}
              className="rounded-xl px-3 py-2 text-xs text-body transition-colors hover:text-ink"
            >
              {t('chainEditor.mainChainSettings.minimumDurationSettings.clear')}
            </button>
          </div>
          <p className="text-xs text-muted">
            {t(
              'chainEditor.mainChainSettings.minimumDurationSettings.onceTheMinimumIsReachedYouCanCompleteEarly',
            )}
          </p>
        </div>
      </details>
    </div>
  );
}
