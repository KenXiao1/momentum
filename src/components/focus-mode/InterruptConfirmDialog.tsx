import { useId } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useI18n } from '../../i18n';
import { DialogShell } from '../shared/DialogShell';

interface InterruptConfirmDialogProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function InterruptConfirmDialog({
  isOpen,
  onCancel,
  onConfirm,
}: InterruptConfirmDialogProps) {
  const { t } = useI18n();
  const titleId = useId();
  const descriptionId = useId();
  if (!isOpen) return null;

  return (
    <DialogShell
      titleId={titleId}
      descriptionId={descriptionId}
      onClose={onCancel}
      role="alertdialog"
      className="w-full max-w-md rounded-3xl border border-red-200 bg-surface p-8 shadow-2xl dark:border-red-800"
    >
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
          <AlertTriangle className="h-8 w-8 text-red-500" />
        </div>

        <h3 id={titleId} className="mb-4 text-2xl font-bold text-ink">
          {t('focusMode.interruptConfirmDialog.interruptTask')}
        </h3>

        <p id={descriptionId} className="mb-8 leading-relaxed text-body">
          {t(
            'focusMode.interruptConfirmDialog.interruptingWillFailTheTaskAndResetYourMain',
          )}
        </p>

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-2xl bg-surface-subtle px-6 py-3 text-ink transition duration-300 hover:bg-surface-strong"
          >
            {t('bettingModal.bettingFormSections.cancel')}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-2xl bg-red-500 px-6 py-3 text-white shadow-lg transition duration-300 hover:bg-red-600"
          >
            {t('focusMode.interruptConfirmDialog.interrupt')}
          </button>
        </div>
      </div>
    </DialogShell>
  );
}
