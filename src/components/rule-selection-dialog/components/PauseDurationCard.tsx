import { type Translator } from '../../../i18n';
export function PauseDurationCard({
  t,
  durationMinutes,
  onDurationMinutesChange,
  isIndefinite,
  onIndefiniteChange,
}: {
  t: Translator;
  durationMinutes?: number;
  onDurationMinutesChange: (value: number | undefined) => void;
  isIndefinite: boolean;
  onIndefiniteChange: (value: boolean) => void;
}) {
  return (
    <div className="mx-6 mt-4 rounded-2xl bg-surface-subtle p-4">
      <h3 className="mb-3 font-medium text-ink">
        {t('ruleSelectionDialog.pauseDurationCard.pauseDuration')}
      </h3>

      <div className="flex items-center space-x-4">
        <input
          type="number"
          min="1"
          aria-label={t(
            'ruleSelectionDialog.pauseDurationCard.pauseDurationInMinutes',
          )}
          value={durationMinutes ?? ''}
          onChange={(event) => {
            const raw = event.target.value;
            if (!raw) {
              onDurationMinutesChange(undefined);
              return;
            }

            const parsed = Number.parseInt(raw, 10);
            onDurationMinutesChange(
              Number.isFinite(parsed) ? parsed : undefined,
            );
          }}
          placeholder={t('ruleSelectionDialog.pauseDurationCard.minutes')}
          disabled={isIndefinite}
          className="w-full rounded-xl border border-line-strong bg-field px-4 py-2 text-ink focus:ring-2 focus:ring-primary-500 focus:outline-hidden disabled:bg-surface-strong"
        />
      </div>

      <div className="mt-2 flex items-center justify-end">
        <label htmlFor="isIndefinite" className="mr-2 text-sm text-muted">
          {t('ruleSelectionDialog.pauseDurationCard.indefinite')}
        </label>
        <input
          type="checkbox"
          id="isIndefinite"
          checked={isIndefinite}
          onChange={(event) => {
            const checked = event.target.checked;
            onIndefiniteChange(checked);
            if (checked) {
              onDurationMinutesChange(undefined);
            }
          }}
          className="h-4 w-4 rounded-sm border-line-strong bg-surface-subtle text-primary-600 focus:ring-2 focus:ring-primary-500 dark:ring-offset-gray-800 dark:focus:ring-primary-600"
        />
      </div>
    </div>
  );
}
