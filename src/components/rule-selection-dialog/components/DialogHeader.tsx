import { translate } from '../../../i18n/translate';
import { type Translator } from '../../../i18n';
import { CheckCircle, Clock, X } from 'lucide-react';
import type { ActionType } from '../types';
import {
  getActionBgClass,
  getActionColorClass,
  getActionDisplayName,
} from '../utils';

export function DialogHeader({
  actionType,
  t,
  language,
  onCancel,
}: {
  actionType: ActionType;
  t: Translator;
  language: string;
  onCancel: () => void;
}) {
  const actionColor = getActionColorClass(actionType);
  const actionBg = getActionBgClass(actionType);
  const actionLabel = getActionDisplayName(actionType, t);

  return (
    <div className="flex shrink-0 items-center justify-between border-b border-line p-6">
      <div className="flex items-center space-x-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-2xl ${actionBg}`}
        >
          {actionType === 'pause' ? (
            <Clock className={actionColor} size={20} />
          ) : (
            <CheckCircle className={actionColor} size={20} />
          )}
        </div>
        <div>
          <h2 className="text-xl font-bold text-ink">
            <span id="rule-selection-dialog-title">
              {t('ruleSelectionDialog.dialogHeader.chooseExceptionRule')}
            </span>
          </h2>
          <p className="text-sm text-muted">
            {translate(
              language === 'zh' ? 'zh' : 'en',
              'ruleSelectionDialog.dialogHeader.chooseARuleForActionLabel',
              { actionLabel: actionLabel },
            )}
          </p>
        </div>
      </div>

      <button
        onClick={onCancel}
        aria-label={t('rsip.rsipViolationDialog.closeDialog')}
        className="rounded-xl bg-surface-subtle p-2 text-muted transition-colors hover:bg-surface-strong"
      >
        <X size={20} />
      </button>
    </div>
  );
}
