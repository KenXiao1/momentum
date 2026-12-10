import { AlertTriangle, Shield, X } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import type { RSIPNode } from '../../types';
import { useI18n } from '../../i18n';
import { DialogShell } from '../shared/DialogShell';

interface RSIPViolationDialogProps {
  isOpen: boolean;
  node: RSIPNode;
  descendants: RSIPNode[];
  groupMessage?: string;
  onConfirm: (payload: { reasonCode?: string; repairHint?: string }) => void;
  onCancel: () => void;
}

export function RSIPViolationDialog({
  isOpen,
  node,
  descendants,
  groupMessage,
  onConfirm,
  onCancel,
}: RSIPViolationDialogProps) {
  const { t } = useI18n();
  const titleId = useId();
  const descriptionId = useId();
  const [reasonCode, setReasonCode] = useState('');
  const [repairHint, setRepairHint] = useState('');

  const reinforcementLevel = node.reinforcementLevel ?? 0;

  const dangerMessage = useMemo(() => {
    if (reinforcementLevel > 0) {
      return t('rsip.rsipViolationDialog.reinforcementWarning', {
        currentLevel: reinforcementLevel,
        nextLevel: Math.max(0, reinforcementLevel - 1),
      });
    }
    if (descendants.length === 0) {
      return t('rsip.rsipViolationDialog.removalWarningSingle');
    }
    return t('rsip.rsipViolationDialog.removalWarning', {
      count: descendants.length,
    });
  }, [t, reinforcementLevel, descendants.length]);

  if (!isOpen) return null;

  return (
    <DialogShell
      titleId={titleId}
      descriptionId={descriptionId}
      onClose={onCancel}
      role="alertdialog"
      className="relative w-full max-w-lg overflow-y-auto rounded-2xl border border-red-500/30 bg-gray-900 p-6 shadow-xl"
    >
      <button
        type="button"
        onClick={onCancel}
        aria-label={t('rsip.rsipViolationDialog.closeDialog')}
        className="focus-ring absolute top-4 right-4 cursor-pointer rounded-sm p-1 text-white/40 transition-colors hover:text-white/70"
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-red-500/20 p-3">
          <AlertTriangle className="text-red-400" size={24} />
        </div>
        <div>
          <h3 id={titleId} className="text-lg font-semibold text-white">
            {t('rsip.rsipViolationDialog.confirmViolation')}
          </h3>
          <p id={descriptionId} className="text-sm text-red-300/70">
            {t('rsip.rsipViolationDialog.recordedInStats')}
          </p>
        </div>
      </div>

      <div className="mb-4 rounded-xl bg-red-500/10 p-4 text-sm text-red-200">
        <div className="mb-2 flex items-center gap-2">
          <span>{node.emoji || '🧭'}</span>
          <span className="font-semibold">{node.title}</span>
          {reinforcementLevel > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-xs text-amber-300">
              <Shield size={12} /> +{reinforcementLevel}
            </span>
          )}
        </div>
        <p>{dangerMessage}</p>
        {groupMessage && <p className="mt-2 text-amber-200">{groupMessage}</p>}
      </div>

      {reinforcementLevel <= 0 && descendants.length > 0 && (
        <div className="mb-4 max-h-40 overflow-y-auto rounded-xl bg-red-500/10 p-3">
          <p className="mb-2 text-sm text-red-200">
            {t('rsip.rsipViolationDialog.impactedDescendants')}
          </p>
          <ul className="space-y-1 text-sm text-red-300/80">
            {descendants.map((descendant) => (
              <li key={descendant.id}>
                • {descendant.emoji || '🧭'} {descendant.title}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mb-4 grid grid-cols-1 gap-3">
        <input
          value={reasonCode}
          onChange={(event) => setReasonCode(event.target.value)}
          placeholder={t('rsip.rsipViolationDialog.violationReasonOptional')}
          aria-label={t('rsip.rsipViolationDialog.violationReasonOptional')}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-red-400 focus:outline-hidden"
        />
        <input
          value={repairHint}
          onChange={(event) => setRepairHint(event.target.value)}
          placeholder={t('rsip.rsipViolationDialog.repairHintOptional')}
          aria-label={t('rsip.rsipViolationDialog.repairHintOptional')}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-red-400 focus:outline-hidden"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 cursor-pointer rounded-xl bg-white/10 py-2.5 text-white transition hover:bg-white/20"
        >
          {t('bettingModal.bettingFormSections.cancel')}
        </button>
        <button
          type="button"
          onClick={() =>
            onConfirm({
              reasonCode: reasonCode.trim() || undefined,
              repairHint: repairHint.trim() || undefined,
            })
          }
          className="flex-1 cursor-pointer rounded-xl bg-red-500 py-2.5 font-medium text-white transition hover:bg-red-400"
        >
          {t('rsip.rsipViolationDialog.confirmViolationVariant2')}
        </button>
      </div>
    </DialogShell>
  );
}
