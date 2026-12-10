import { type Translator } from '../../../../i18n';
import { Clock, Infinity as InfinityIcon } from 'lucide-react';
import { NumericSliderField } from '../../../shared/NumericSliderField';
import type { ChainEditorFormModel } from '../../hooks/useChainEditorForm';
import { DURATION_PRESETS } from '../../constants';
import { MinimumDurationSettings } from './MinimumDurationSettings';

export function TaskDurationSettings({
  form,
  t: t,
}: {
  form: ChainEditorFormModel;
  t: Translator;
}) {
  return (
    <div className="animate-scale-in p-5 md:p-6">
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Clock className="text-primary-500" size={20} aria-hidden="true" />
          <div className="min-w-0">
            <h4
              id="task-duration-label"
              className="text-base font-semibold text-ink"
            >
              {t(
                'chainEditor.mainChainSettings.taskDurationSettings.taskDuration',
              )}
            </h4>
            <p id="task-duration-description" className="text-sm text-muted">
              {t(
                'chainEditor.mainChainSettings.taskDurationSettings.setAPracticalTimeBoundary',
              )}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-body">
            <InfinityIcon
              className="text-purple-500"
              size={16}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap">
              {t('chainEditor.mainChainSettings.taskDurationSettings.noTimer')}
            </span>
          </div>
          <label
            className="relative inline-flex cursor-pointer items-center"
            aria-label={t(
              'chainEditor.mainChainSettings.taskDurationSettings.noTimer',
            )}
          >
            <input
              type="checkbox"
              checked={form.isDurationless}
              onChange={(event) => form.setIsDurationless(event.target.checked)}
              className="peer sr-only"
            />
            <span className="peer h-6 w-11 rounded-full bg-surface-strong peer-checked:bg-purple-500 peer-focus:ring-4 peer-focus:ring-purple-300 peer-focus:outline-hidden after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white dark:border-gray-600 dark:peer-focus:ring-purple-800" />
          </label>
        </div>
      </div>
      {form.isDurationless ? (
        <MinimumDurationSettings form={form} t={t} />
      ) : (
        <div className="space-y-4">
          <select
            id="task-duration"
            aria-labelledby="task-duration-label"
            aria-describedby="task-duration-description"
            name="taskDuration"
            value={form.isCustomDuration ? 'custom' : form.duration}
            onChange={(event) => {
              if (event.target.value === 'custom') {
                form.setIsCustomDuration(true);
                form.setDuration(60);
              } else {
                form.setIsCustomDuration(false);
                form.setDuration(Number(event.target.value));
              }
            }}
            className="w-full rounded-2xl border border-line bg-surface-subtle px-4 py-3 text-ink transition duration-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden"
            required
          >
            {DURATION_PRESETS.map((preset) => (
              <option key={preset} value={preset} className="bg-field text-ink">
                {t('chainEditor.auxiliaryChainSettingsSection.presetMin', {
                  preset: preset,
                })}
              </option>
            ))}
            <option value="custom" className="bg-field text-ink">
              {t('chainEditor.auxiliaryChainSettingsSection.customDuration')}
            </option>
          </select>
          {form.isCustomDuration && (
            <NumericSliderField
              id="duration-slider"
              label={t(
                'chainEditor.auxiliaryChainSettingsSection.customDuration',
              )}
              description={t(
                'chainEditor.mainChainSettings.taskDurationSettings.dragTheSliderOrUseKeyboardInputToSet',
              )}
              value={form.duration}
              onChange={form.setDuration}
              min={1}
              max={300}
              unit={t('chainEditor.auxiliaryChainSettingsSection.min')}
              formatValue={(value) =>
                t(
                  'chainEditor.mainChainSettings.taskDurationSettings.valueMin',
                  { value: value },
                )
              }
              debounceMs={50}
            />
          )}
        </div>
      )}
    </div>
  );
}
