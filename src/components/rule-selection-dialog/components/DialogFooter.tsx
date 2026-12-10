import { type Translator } from '../../../i18n';
export function DialogFooter({
  t,
  count,
  onCancel,
}: {
  language: string;
  t: Translator;
  count: number;
  onCancel: () => void;
}) {
  const availableRulesText =
    count === 1
      ? t('counts.ruleAvailable', { count })
      : t('counts.rulesAvailable', { count });

  return (
    <div className="shrink-0 border-t border-line bg-surface-subtle p-6">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted">{availableRulesText}</div>
        <button
          onClick={onCancel}
          className="px-4 py-2 text-muted transition-colors hover:text-gray-800 dark:hover:text-gray-200"
        >
          {t('ruleSelectionDialog.dialogFooter.cancel')}
        </button>
      </div>
    </div>
  );
}
