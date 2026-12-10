import { type Translator } from '../../i18n';
import React from 'react';
import { Bell } from 'lucide-react';

import {
  AUXILIARY_SIGNAL_TEMPLATES,
  CUSTOM_AUXILIARY_SIGNAL_VALUE,
} from '../chain-editor/constants';

const ERROR_INPUT_BORDER_CLASSES =
  'border-red-500 focus:border-red-500 focus:ring-red-500/20';

interface FormErrors {
  auxiliarySignal?: string;
}

interface AuxiliarySignalSectionProps {
  auxiliarySignal: string;
  customAuxiliarySignal: string;
  errors: FormErrors;
  language: 'zh' | 'en';
  onAuxiliarySignalSelect: (value: string) => void;
  onCustomAuxiliarySignalChange: (value: string) => void;
  t: Translator;
}

const AuxiliarySignalSectionComponent: React.FC<
  AuxiliarySignalSectionProps
> = ({
  auxiliarySignal,
  customAuxiliarySignal,
  errors,
  language,
  onAuxiliarySignalSelect,
  onCustomAuxiliarySignalChange,
  t,
}) => (
  <div
    data-testid="task-group-editor-auxiliary-signal"
    className="bento-card animate-scale-in border-l-4 border-l-blue-500 p-4 md:p-5"
  >
    <div className="mb-3 flex items-center gap-3">
      <Bell className="text-blue-500" size={18} />
      <div className="min-w-0">
        <h4
          id="auxiliary-signal-label"
          className="text-base font-semibold text-ink"
        >
          {t('chainDetail.chainDetailStats.bookingSignal')}
        </h4>
      </div>
    </div>

    <select
      id="auxiliary-signal"
      aria-labelledby="auxiliary-signal-label"
      name="auxiliarySignal"
      value={auxiliarySignal}
      onChange={(e) => onAuxiliarySignalSelect(e.target.value)}
      className={`w-full border bg-surface-subtle ${
        errors.auxiliarySignal
          ? ERROR_INPUT_BORDER_CLASSES
          : 'border-line focus:border-blue-500 focus:ring-blue-500/20'
      } rounded-2xl px-4 py-3 text-ink transition duration-300 focus:ring-2 focus:outline-hidden`}
      required
    >
      <option value="" disabled className="text-gray-400">
        {t('chainEditor.auxiliaryChainSettingsSection.chooseABookingSignal')}
      </option>
      {AUXILIARY_SIGNAL_TEMPLATES.map((template, index) => (
        <option
          key={index}
          value={template.value}
          className="bg-field text-ink"
        >
          {template.label(language)}
        </option>
      ))}
    </select>

    {auxiliarySignal === CUSTOM_AUXILIARY_SIGNAL_VALUE && (
      <input
        type="text"
        id="custom-auxiliary-signal"
        name="customAuxiliarySignal"
        value={customAuxiliarySignal}
        onChange={(e) => onCustomAuxiliarySignalChange(e.target.value)}
        placeholder={t(
          'chainEditor.auxiliaryChainSettingsSection.enterYourCustomBookingSignal',
        )}
        className={`mt-3 w-full border bg-surface-subtle ${
          errors.auxiliarySignal
            ? ERROR_INPUT_BORDER_CLASSES
            : 'border-line focus:border-blue-500 focus:ring-blue-500/20'
        } rounded-2xl px-4 py-3 text-ink placeholder-faint transition duration-300 focus:ring-2 focus:outline-hidden`}
        required
      />
    )}

    {errors.auxiliarySignal && (
      <p className="mt-2 text-sm text-red-600 dark:text-red-400">
        {errors.auxiliarySignal}
      </p>
    )}
  </div>
);

export const AuxiliarySignalSection = React.memo(
  AuxiliarySignalSectionComponent,
);

AuxiliarySignalSection.displayName = 'AuxiliarySignalSection';
