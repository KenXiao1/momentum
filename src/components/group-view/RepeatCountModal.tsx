import { type Translator } from '../../i18n';
import { useId } from 'react';
import type React from 'react';
import { X } from 'lucide-react';
import { DialogShell } from '../shared/DialogShell';

export function RepeatCountModal({
  isOpen,
  t,
  repeatCount,
  setRepeatCount,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  t: Translator;
  repeatCount: number;
  setRepeatCount: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
  onSave: () => void;
}) {
  const titleId = useId();
  const inputId = useId();
  if (!isOpen) return null;

  return (
    <DialogShell
      titleId={titleId}
      onClose={onClose}
      className="w-full max-w-md animate-scale-in rounded-2xl border border-line bg-surface p-6 shadow-2xl"
    >
      <div className="mb-6 flex items-center justify-between">
        <h3 id={titleId} className="text-xl font-bold text-ink">
          {t('groupView.repeatCountModal.setRepeatCount')}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('accountModal.close')}
          className="rounded-lg p-2 text-gray-400 hover:bg-surface-subtle hover:text-body"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="mb-6">
        <label
          htmlFor={inputId}
          className="mb-3 block text-sm font-medium text-body"
        >
          {t('groupView.repeatCountModal.repeatCount199')}
        </label>
        <div className="flex items-center space-x-4">
          <button
            type="button"
            onClick={() => setRepeatCount(Math.max(1, repeatCount - 1))}
            aria-label={t('groupView.repeatCountModal.decrease')}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong font-bold text-body transition-colors hover:bg-gray-300 dark:hover:bg-slate-500"
            disabled={repeatCount <= 1}
          >
            -
          </button>

          <input
            id={inputId}
            type="number"
            min="1"
            max="99"
            value={repeatCount}
            onChange={(event) => {
              const value = parseInt(event.target.value) || 1;
              setRepeatCount(Math.min(99, Math.max(1, value)));
            }}
            className="h-12 w-20 rounded-xl border border-line-strong bg-surface-subtle text-center text-2xl font-bold text-ink focus:border-transparent focus:ring-2 focus:ring-primary-500"
          />

          <button
            type="button"
            onClick={() => setRepeatCount(Math.min(99, repeatCount + 1))}
            aria-label={t('groupView.repeatCountModal.increase')}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong font-bold text-body transition-colors hover:bg-gray-300 dark:hover:bg-slate-500"
            disabled={repeatCount >= 99}
          >
            +
          </button>
        </div>

        <p className="mt-2 text-xs text-muted">
          {t(
            'groupView.repeatCountModal.setHowManyTimesThisUnitMustBeRepeated',
          )}
        </p>
      </div>

      <div className="flex space-x-3">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 rounded-xl border border-line-strong px-4 py-3 text-body transition-colors hover:bg-surface-subtle"
        >
          {t('bettingModal.bettingFormSections.cancel')}
        </button>
        <button
          type="button"
          onClick={onSave}
          className="flex-1 rounded-xl bg-primary-500 px-4 py-3 font-medium text-white transition-colors hover:bg-primary-600"
        >
          {t('groupView.repeatCountModal.save')}
        </button>
      </div>
    </DialogShell>
  );
}
