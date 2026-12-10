import { useState } from 'react';
import { useI18n } from '../../i18n';
import type { RSIPMode } from '../../types';
import { ConfirmationDialog } from '../ConfirmationDialog';

interface RSIPModeSwitchProps {
  mode: RSIPMode;
  onModeChange: (mode: RSIPMode) => void;
  /** Strict mode only: consecutive days the tree was opened. */
  openStreak?: number;
}

export function RSIPModeSwitch({
  mode,
  onModeChange,
  openStreak,
}: RSIPModeSwitchProps) {
  const { t } = useI18n();
  const [confirmingFree, setConfirmingFree] = useState(false);

  // Leaving strict mode loosens a commitment, so it takes a second, informed
  // step. Entering it never needs one.
  const choose = (next: RSIPMode) => {
    if (next === mode) return;
    if (next === 'free') {
      setConfirmingFree(true);
      return;
    }
    onModeChange(next);
  };

  const buttonClass = (option: RSIPMode) => {
    if (option !== mode) {
      return 'text-gray-500 hover:text-gray-700 dark:text-white/50 dark:hover:text-white/70';
    }
    return option === 'strict'
      ? 'bg-linear-to-r from-purple-500 to-violet-500 text-white'
      : 'bg-white text-gray-900 shadow-xs dark:bg-white/20 dark:text-white';
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-100 p-4 dark:border-white/10 dark:bg-white/5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          id="rsip-mode-label"
          className="font-medium text-gray-700 dark:text-white/70"
        >
          {t('rsip.rsipModeSwitch.mode')}
        </span>
        <div
          role="group"
          aria-labelledby="rsip-mode-label"
          className="flex rounded-xl bg-gray-200 p-1 dark:bg-white/10"
        >
          {(['free', 'strict'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              onClick={() => choose(option)}
              className={`focus-ring cursor-pointer rounded-lg px-4 py-2 transition ${buttonClass(option)}`}
            >
              {option === 'free'
                ? t('rsip.rsipModeSwitch.free')
                : t('rsip.rsipModeSwitch.strict')}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 font-chinese text-sm text-gray-600 dark:text-white/60">
        {mode === 'strict'
          ? t('rsip.rsipModeSwitch.strictExplain')
          : t('rsip.rsipModeSwitch.freeExplain')}
        {mode === 'strict' && openStreak !== undefined && openStreak > 0 && (
          <span className="text-gray-500 dark:text-white/40">
            {' '}
            · {t('rsip.rsipModeSwitch.openStreak', { days: openStreak })}
          </span>
        )}
      </p>

      <ConfirmationDialog
        isOpen={confirmingFree}
        title={t('rsip.rsipModeSwitch.leaveStrictTitle')}
        message={t('rsip.rsipModeSwitch.leaveStrictMessage')}
        confirmText={t('rsip.rsipModeSwitch.leaveStrictConfirm')}
        cancelText={t('rsip.rsipModeSwitch.stayStrict')}
        confirmButtonClass="bg-violet-600 hover:bg-violet-700"
        onConfirm={() => {
          setConfirmingFree(false);
          onModeChange('free');
        }}
        onCancel={() => setConfirmingFree(false)}
      />
    </div>
  );
}
