import { useId, useRef, useState, type FormEvent } from 'react';
import { Layers, X } from 'lucide-react';
import { useI18n } from '../../i18n';
import { DialogShell } from '../shared/DialogShell';
import type { RSIPGroupDraft } from './hooks/useRSIPViewModel.types';

interface RSIPGroupDialogProps {
  onCreate: (draft: RSIPGroupDraft) => Promise<void>;
  onClose: () => void;
}

const MAX_TOLERANCE = 10;
const inputClass =
  'rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 font-chinese text-gray-900 transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden disabled:opacity-60 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100';
const labelClass =
  'mb-2 block font-chinese text-sm font-medium text-gray-700 dark:text-slate-300';

/** Collects a new policy group, explaining what its tolerance does. */
export function RSIPGroupDialog({ onCreate, onClose }: RSIPGroupDialogProps) {
  const { t } = useI18n();
  const ids = {
    dialogTitle: useId(),
    name: useId(),
    tolerance: useId(),
    toleranceHint: useId(),
    emoji: useId(),
  };
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [tolerance, setTolerance] = useState(1);
  const [emoji, setEmoji] = useState('🧱');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!name.trim()) {
      setError(t('rsip.rsipGroupDialog.nameRequired'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onCreate({ title: name.trim(), faultTolerance: tolerance, emoji });
      onClose();
    } catch {
      // error-handling: the domain layer logged it; the dialog stays open to retry
      setError(t('rsip.rsipGroupDialog.createFailed'));
      setBusy(false);
    }
  };

  return (
    <DialogShell
      titleId={ids.dialogTitle}
      onClose={onClose}
      initialFocusRef={nameInputRef}
      overlayClassName="z-60"
      className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white shadow-2xl dark:bg-slate-800"
    >
      <form onSubmit={(event) => void handleSubmit(event)}>
        <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-slate-600">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-900/30">
              <Layers
                size={18}
                className="text-indigo-700 dark:text-indigo-300"
              />
            </div>
            <h3
              id={ids.dialogTitle}
              className="font-chinese text-xl font-bold text-gray-900 dark:text-slate-100"
            >
              {t('rsip.rsipGroupDialog.title')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('rsip.rsipNodeEditDialog.close')}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 transition-colors hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            <X size={22} className="text-gray-600 dark:text-slate-300" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <p className="font-chinese text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            {t('rsip.rsipGroupDialog.explain')}
          </p>

          <div className="grid grid-cols-[1fr_auto] gap-3">
            <div>
              <label htmlFor={ids.name} className={labelClass}>
                {t('rsip.rsipGroupDialog.name')}
              </label>
              <input
                id={ids.name}
                ref={nameInputRef}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t('rsip.rsipGroupDialog.namePlaceholder')}
                disabled={busy}
                className={`${inputClass} w-full`}
              />
            </div>
            <div className="w-20">
              <label htmlFor={ids.emoji} className={labelClass}>
                {t('rsip.rsipGroupDialog.icon')}
              </label>
              <input
                id={ids.emoji}
                value={emoji}
                onChange={(event) => setEmoji(event.target.value)}
                maxLength={4}
                disabled={busy}
                className={`${inputClass} w-full text-center`}
              />
            </div>
          </div>

          <div>
            <label htmlFor={ids.tolerance} className={labelClass}>
              {t('rsip.rsipGroupDialog.tolerance')}
            </label>
            <input
              id={ids.tolerance}
              type="number"
              min={0}
              max={MAX_TOLERANCE}
              value={tolerance}
              onChange={(event) =>
                setTolerance(
                  Math.max(
                    0,
                    Math.min(
                      MAX_TOLERANCE,
                      Math.floor(Number(event.target.value)) || 0,
                    ),
                  ),
                )
              }
              aria-describedby={ids.toleranceHint}
              disabled={busy}
              className={`${inputClass} w-28`}
            />
            <p
              id={ids.toleranceHint}
              className="mt-2 font-chinese text-xs leading-relaxed text-gray-600 dark:text-slate-400"
            >
              {tolerance === 0
                ? t('rsip.rsipGroupDialog.toleranceZero')
                : t('rsip.rsipGroupDialog.toleranceHint', {
                    count: tolerance,
                  })}
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="font-chinese text-sm text-red-600 dark:text-red-300"
            >
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring flex-1 rounded-xl bg-gray-100 px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
            >
              {t('bettingModal.bettingFormSections.cancel')}
            </button>
            <button
              type="submit"
              disabled={busy}
              className="focus-ring flex-1 rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t('rsip.rsipGroupDialog.create')}
            </button>
          </div>
        </div>
      </form>
    </DialogShell>
  );
}
