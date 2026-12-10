import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import { useI18n } from '../../i18n';
import type { RSIPNode, RSIPNodeGroup } from '../../types';
import { Switch } from '../Switch';
import { DialogShell } from '../shared/DialogShell';
import { getRsipTypeLabel, groupOptionLabel, rsipTypeEmojiMap } from './rsipUi';

export type RSIPNodeEditPatch = Pick<
  RSIPNode,
  | 'title'
  | 'rule'
  | 'type'
  | 'emoji'
  | 'useTimer'
  | 'timerMinutes'
  | 'isPassive'
  | 'groupId'
>;

interface RSIPNodeEditDialogProps {
  node: RSIPNode;
  /** Policies under this one, which a delete removes with it. */
  descendantCount: number;
  groups: RSIPNodeGroup[];
  /** Strict mode with progress to lose: changing the rule restarts the node. */
  ruleChangeResetsProgress?: boolean;
  onSave: (patch: RSIPNodeEditPatch) => Promise<void>;
  onDelete: () => Promise<void>;
  onClose: () => void;
}

const DEFAULT_TIMER_MINUTES = 15;

function clampMinutes(value: number): number {
  return Math.max(1, Math.min(180, Math.floor(value) || 1));
}

const inputClass =
  'w-full rounded-2xl border border-line bg-surface-subtle px-4 py-3 text-ink transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden disabled:opacity-60';
const labelClass = 'mb-2 block text-sm font-medium text-body';

export function RSIPNodeEditDialog({
  node,
  descendantCount,
  groups,
  ruleChangeResetsProgress = false,
  onSave,
  onDelete,
  onClose,
}: RSIPNodeEditDialogProps) {
  const { t, language } = useI18n();
  const ids = {
    dialogTitle: useId(),
    title: useId(),
    rule: useId(),
    type: useId(),
    group: useId(),
    minutes: useId(),
    ruleWarning: useId(),
  };
  const titleInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(node.title);
  const [rule, setRule] = useState(node.rule);
  const [type, setType] = useState(node.type ?? 'policy');
  const [emoji, setEmoji] = useState(node.emoji);
  const [useTimer, setUseTimer] = useState(Boolean(node.useTimer));
  const [timerMinutes, setTimerMinutes] = useState(
    node.timerMinutes ?? DEFAULT_TIMER_MINUTES,
  );
  const [isPassive, setIsPassive] = useState(Boolean(node.isPassive));
  const [groupId, setGroupId] = useState(node.groupId);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const keepButtonRef = useRef<HTMLButtonElement>(null);

  // The confirmation opens at the bottom of a scrollable dialog: bring it into
  // view and start on the safe choice.
  useEffect(() => {
    if (!confirmingDelete) return;
    keepButtonRef.current?.scrollIntoView?.({ block: 'nearest' });
    keepButtonRef.current?.focus();
  }, [confirmingDelete]);

  const showRuleWarning =
    ruleChangeResetsProgress && rule.trim() !== node.rule.trim();

  const knownTypes = Object.keys(rsipTypeEmojiMap);
  const typeOptions = knownTypes.includes(type)
    ? knownTypes
    : [type, ...knownTypes];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!title.trim() || !rule.trim()) {
      setError(t('rsip.rsipNodeEditDialog.required'));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onSave({
        title: title.trim(),
        rule: rule.trim(),
        type,
        emoji,
        useTimer,
        timerMinutes: useTimer ? clampMinutes(timerMinutes) : undefined,
        isPassive,
        groupId,
      });
    } catch {
      // error-handling: the domain layer logged it; the dialog stays open to retry
      setError(t('rsip.rsipNodeEditDialog.saveFailed'));
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await onDelete();
    } catch {
      // error-handling: the domain layer logged it; the dialog stays open to retry
      setError(t('rsip.rsipNodeEditDialog.deleteFailed'));
      setBusy(false);
    }
  };

  return (
    <DialogShell
      titleId={ids.dialogTitle}
      onClose={onClose}
      initialFocusRef={titleInputRef}
      overlayClassName="z-60"
      className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-surface shadow-2xl"
    >
      <form onSubmit={(event) => void handleSubmit(event)}>
        <div className="flex items-center justify-between border-b border-line p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-900/30">
              <Pencil
                size={18}
                className="text-emerald-700 dark:text-emerald-300"
              />
            </div>
            <h3 id={ids.dialogTitle} className="text-xl font-bold text-ink">
              {t('rsip.rsipNodeEditDialog.title')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('rsip.rsipNodeEditDialog.close')}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl bg-surface-subtle transition-colors hover:bg-surface-strong"
          >
            <X size={22} className="text-body" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div>
            <label htmlFor={ids.title} className={labelClass}>
              {t('rsip.rsipForm.policyTitle')}
            </label>
            <input
              id={ids.title}
              ref={titleInputRef}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              disabled={busy}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor={ids.rule} className={labelClass}>
              {t('rsip.rsipForm.rule')}
            </label>
            <textarea
              id={ids.rule}
              value={rule}
              onChange={(event) => setRule(event.target.value)}
              disabled={busy}
              rows={3}
              aria-describedby={showRuleWarning ? ids.ruleWarning : undefined}
              className={`${inputClass} resize-y`}
            />
            {showRuleWarning && (
              <p
                id={ids.ruleWarning}
                className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800 dark:bg-amber-500/10 dark:text-amber-200"
              >
                {t('rsip.rsipNodeEditDialog.ruleChangeResets')}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={ids.type} className={labelClass}>
                {t('rsip.rsipForm.nodeType')}
              </label>
              <select
                id={ids.type}
                value={type}
                onChange={(event) => {
                  const nextType = event.target.value;
                  setType(nextType);
                  setEmoji(rsipTypeEmojiMap[nextType] ?? emoji);
                }}
                disabled={busy}
                className={inputClass}
              >
                {typeOptions.map((option) => (
                  <option key={option} value={option}>
                    {rsipTypeEmojiMap[option] ?? ''}{' '}
                    {getRsipTypeLabel(language, option)}
                  </option>
                ))}
              </select>
            </div>

            {groups.length > 0 && (
              <div>
                <label htmlFor={ids.group} className={labelClass}>
                  {t('rsip.rsipForm.policyGroup')}
                </label>
                <select
                  id={ids.group}
                  value={groupId ?? ''}
                  onChange={(event) =>
                    setGroupId(event.target.value || undefined)
                  }
                  disabled={busy}
                  className={inputClass}
                >
                  <option value="">{t('rsip.rsipForm.noGroup')}</option>
                  {groups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {groupOptionLabel(group, t)}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-2xl bg-surface-subtle px-4 py-3">
              <span className="text-sm text-body">
                {t('rsip.rsipForm.enableTimer')}
              </span>
              <Switch
                checked={useTimer}
                onCheckedChange={setUseTimer}
                disabled={busy}
                aria-label={t('rsip.rsipForm.enableTimer')}
              />
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-surface-subtle px-4 py-3">
              <span className="text-sm text-body">
                {t('rsip.rsipForm.passivePolicy')}
              </span>
              <Switch
                checked={isPassive}
                onCheckedChange={setIsPassive}
                disabled={busy}
                aria-label={t('rsip.rsipForm.passivePolicy')}
              />
            </div>
          </div>

          {useTimer && (
            <div>
              <label htmlFor={ids.minutes} className={labelClass}>
                {t('rsip.rsipForm.timerMinutes')}
              </label>
              <input
                id={ids.minutes}
                type="number"
                min={1}
                max={180}
                value={timerMinutes}
                onChange={(event) =>
                  setTimerMinutes(clampMinutes(Number(event.target.value)))
                }
                disabled={busy}
                className={inputClass}
              />
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-300">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring flex-1 rounded-xl bg-surface-subtle px-4 py-3 font-medium text-body transition-colors hover:bg-surface-strong"
            >
              {t('bettingModal.bettingFormSections.cancel')}
            </button>
            <button
              type="submit"
              disabled={busy}
              className="focus-ring flex-1 rounded-xl bg-emerald-600 px-4 py-3 font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t('rsip.rsipNodeEditDialog.save')}
            </button>
          </div>
        </div>

        <div className="border-t border-line p-6">
          <p className="text-sm font-medium text-ink">
            {t('rsip.rsipNodeEditDialog.mistakeHeading')}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {t('rsip.rsipNodeEditDialog.mistakeExplain')}
          </p>
          {confirmingDelete ? (
            <div className="mt-3 rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-500/30 dark:bg-red-500/10">
              <p className="text-sm text-red-800 dark:text-red-200">
                {descendantCount > 0
                  ? t('rsip.rsipNodeEditDialog.confirmDeleteWithChildren', {
                      title: node.title,
                      count: descendantCount,
                    })
                  : t('rsip.rsipNodeEditDialog.confirmDeleteSingle', {
                      title: node.title,
                    })}
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  ref={keepButtonRef}
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  disabled={busy}
                  className="focus-ring flex-1 rounded-xl bg-field px-3 py-2 text-sm text-body transition-colors hover:bg-gray-100 dark:hover:bg-slate-600"
                >
                  {t('bettingModal.bettingFormSections.cancel')}
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete()}
                  disabled={busy}
                  className="focus-ring flex-1 rounded-xl bg-red-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {t('rsip.rsipNodeEditDialog.confirmDelete')}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              disabled={busy}
              className="focus-ring mt-3 inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 dark:border-red-500/30 dark:text-red-300 dark:hover:bg-red-500/10"
            >
              <Trash2 size={14} aria-hidden="true" />
              {t('rsip.rsipNodeEditDialog.delete')}
            </button>
          )}
        </div>
      </form>
    </DialogShell>
  );
}
