import type { RSIPNode, RSIPTaskLink } from '../../types';
import { useI18n } from '../../i18n';
import { DialogShell } from '../shared/DialogShell';

export function RSIPTaskLinkConfirmationDialog({
  link,
  node,
  onRespond,
}: {
  link: RSIPTaskLink;
  node: RSIPNode;
  onRespond: (approved: boolean) => void;
}) {
  const { t } = useI18n();
  const isViolation = link.effect === 'mark_rsip_violated';
  return (
    <DialogShell
      titleId="rsip-link-confirm-title"
      onClose={() => onRespond(false)}
      className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-xl"
    >
      <h2
        id="rsip-link-confirm-title"
        className="mb-4 text-xl font-semibold text-ink"
      >
        {t('rsip.rsipTaskLinkConfirmationDialog.confirmTaskIntegration')}
      </h2>
      <p className="mb-6 text-body">
        {isViolation
          ? t(
              'rsip.rsipTaskLinkConfirmationDialog.markPolicyNodeTitleAsViolatedThisMay',
              { nodeTitle: node.title },
            )
          : t(
              'rsip.rsipTaskLinkConfirmationDialog.markPolicyNodeTitleAsExecutedToday',
              { nodeTitle: node.title },
            )}
      </p>
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => onRespond(false)}
          className="rounded-xl bg-surface-subtle px-4 py-2 text-ink"
        >
          {t('bettingModal.bettingFormSections.cancel')}
        </button>
        <button
          type="button"
          onClick={() => onRespond(true)}
          className="rounded-xl bg-primary-500 px-4 py-2 text-white"
        >
          {t('rsip.rsipTaskLinkConfirmationDialog.confirm')}
        </button>
      </div>
    </DialogShell>
  );
}
