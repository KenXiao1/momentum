import { type Translator } from '../../i18n';
import React from 'react';
import { getRsipTypeLabel, rsipTypeColorMap, rsipTypeEmojiMap } from './rsipUi';

interface RSIPFiltersProps {
  filterType: string | null;
  onFilterTypeChange: (next: string | null) => void;
  language: string;
  t: Translator;
}

export const RSIPFilters: React.FC<RSIPFiltersProps> = ({
  filterType,
  onFilterTypeChange,
  language,
  t,
}) => {
  return (
    <div className="bento-card mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <label className="text-sm text-body">
            {t('rsip.rsipFilters.filterByType')}
          </label>
          <select
            value={filterType || ''}
            onChange={(e) => onFilterTypeChange(e.target.value || null)}
            className="rounded-2xl border border-line bg-surface-subtle px-3 py-2 text-ink"
          >
            <option value="">
              {t('bettingModal.bettingFormSections.all')}
            </option>
            {Object.keys(rsipTypeEmojiMap).map((t) => (
              <option key={t} value={t}>
                {getRsipTypeLabel(language, t)}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onFilterTypeChange(null)}
            className="rounded-lg bg-surface-subtle px-2 py-1 text-xs"
          >
            {t('rsip.rsipFilters.clear')}
          </button>
        </div>
        <div className="flex items-center space-x-2">
          {Object.keys(rsipTypeColorMap).map((t) => {
            const col = rsipTypeColorMap[t];
            return (
              <div
                key={t}
                className={`rounded-lg px-2 py-1 ${col.badge} text-xs`}
              >
                {getRsipTypeLabel(language, t)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
