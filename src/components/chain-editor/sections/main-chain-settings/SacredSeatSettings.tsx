import { type Translator } from '../../../../i18n';
import { Crown } from 'lucide-react';
import type { ChainEditorFormModel } from '../../hooks/useChainEditorForm';
import { CUSTOM_TRIGGER_VALUE, TRIGGER_TEMPLATES } from '../../constants';

interface SacredSeatSettingsProps {
  form: ChainEditorFormModel;
  language: 'zh' | 'en';
  t: Translator;
}

export function SacredSeatSettings({
  form,
  language,
  t: t,
}: SacredSeatSettingsProps) {
  return (
    <div className="animate-scale-in p-5 md:p-6">
      <div className="mb-3 flex items-center gap-3">
        <Crown className="text-primary-500" size={18} aria-hidden="true" />
        <div className="min-w-0">
          <h4
            id="sacred-seat-trigger-label"
            className="text-base font-semibold text-ink"
          >
            {t('chainEditor.mainChainSettings.sacredSeatSettings.sacredSeat')}
          </h4>
          <p
            id="sacred-seat-trigger-description"
            className="text-sm text-muted"
          >
            {t(
              'chainEditor.mainChainSettings.sacredSeatSettings.chooseAClearSignalThatStartsThisTask',
            )}
          </p>
        </div>
      </div>
      <select
        id="sacred-seat-trigger"
        aria-labelledby="sacred-seat-trigger-label"
        aria-describedby="sacred-seat-trigger-description"
        name="sacredSeatTrigger"
        value={form.trigger}
        onChange={(event) => form.handleTriggerSelect(event.target.value)}
        className="w-full rounded-2xl border border-line bg-surface-subtle px-4 py-3 text-ink transition duration-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden"
        required
      >
        <option value="" disabled className="text-gray-400">
          {t('chainEditor.mainChainSettings.sacredSeatSettings.chooseATrigger')}
        </option>
        {TRIGGER_TEMPLATES.map((template) => (
          <option
            key={template.value}
            value={template.value}
            className="bg-field text-ink"
          >
            {template.label(language)}
          </option>
        ))}
      </select>
      {form.trigger === CUSTOM_TRIGGER_VALUE && (
        <input
          type="text"
          id="custom-trigger"
          name="customTrigger"
          value={form.customTrigger}
          onChange={(event) => form.setCustomTrigger(event.target.value)}
          placeholder={t(
            'chainEditor.mainChainSettings.sacredSeatSettings.enterYourCustomTrigger',
          )}
          className="mt-3 w-full rounded-2xl border border-line bg-surface-subtle px-4 py-3 text-ink placeholder-faint transition duration-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden"
          required
        />
      )}
    </div>
  );
}
