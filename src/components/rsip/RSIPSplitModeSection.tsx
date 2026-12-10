import { type Translator } from '../../i18n';
import { useId, type Dispatch, type Ref, type SetStateAction } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { getSplitTemplateLabel, type SplitDraftItem } from './rsipViewHelpers';

interface RSIPSplitModeSectionProps {
  splitMode: boolean;
  setSplitMode: (value: boolean) => void;
  splitGoal: string;
  setSplitGoal: (value: string) => void;
  splitItems: SplitDraftItem[];
  setSplitItems: Dispatch<SetStateAction<SplitDraftItem[]>>;
  splitTemplateKeys: string[];
  onApplySplitTemplate: (templateKey: string) => void;
  onAddSplitRow: () => void;
  onSubmitSplit: () => void;
  canAddToday: boolean;
  /** Strict mode accepts one new policy a day. */
  isStrictMode: boolean;
  /** The parent chosen in the form above, which these policies go under. */
  parentTitle?: string;
  t: Translator;
  ref?: Ref<HTMLElement>;
}

const fieldClass =
  'rounded-xl border border-line bg-surface-subtle px-3 py-2 text-sm dark:text-slate-100';

function isFilled(item: SplitDraftItem): boolean {
  return item.title.trim().length > 0 && item.rule.trim().length > 0;
}

export function RSIPSplitModeSection({
  splitMode,
  setSplitMode,
  splitGoal,
  setSplitGoal,
  splitItems,
  setSplitItems,
  splitTemplateKeys,
  onApplySplitTemplate,
  onAddSplitRow,
  onSubmitSplit,
  canAddToday,
  isStrictMode,
  parentTitle,
  t,
  ref,
}: RSIPSplitModeSectionProps) {
  const panelId = useId();
  const headingId = useId();
  const filledCount = splitItems.filter(isFilled).length;
  const overStrictLimit = isStrictMode && filledCount > 1;
  const canSubmit = canAddToday && filledCount > 0 && !overStrictLimit;

  const updateSplitItem = (itemId: string, patch: Partial<SplitDraftItem>) => {
    setSplitItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, ...patch } : item,
      ),
    );
  };
  const removeSplitItem = (itemId: string) => {
    setSplitItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId),
    );
  };

  return (
    <section ref={ref} aria-labelledby={headingId} className="bento-card mb-8">
      <button
        type="button"
        onClick={() => setSplitMode(!splitMode)}
        aria-expanded={splitMode}
        aria-controls={panelId}
        className="focus-ring flex w-full items-start justify-between gap-4 rounded-xl text-left"
      >
        <span>
          <span id={headingId} className="block text-lg font-semibold text-ink">
            {t('rsip.rsipSplitModeSection.heading')}
          </span>
          <span className="mt-1 block text-sm text-muted">
            {t('rsip.rsipSplitModeSection.explain')}
          </span>
        </span>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`mt-1 shrink-0 text-muted transition-transform ${splitMode ? 'rotate-180' : ''}`}
        />
      </button>

      {splitMode && (
        <div id={panelId} className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted">
              {t('rsip.rsipSplitModeSection.templates')}
            </span>
            {splitTemplateKeys.map((templateKey) => (
              <button
                key={templateKey}
                type="button"
                onClick={() => onApplySplitTemplate(templateKey)}
                className="focus-ring rounded-lg bg-surface-subtle px-3 py-1.5 text-xs text-body hover:bg-surface-strong"
              >
                {getSplitTemplateLabel(templateKey, t)}
              </button>
            ))}
          </div>

          <input
            value={splitGoal}
            onChange={(event) => setSplitGoal(event.target.value)}
            aria-label={t('rsip.rsipSplitModeSection.goalLabel')}
            placeholder={t(
              'rsip.rsipSplitModeSection.goalEGSleepEarlyAndWakeEarly',
            )}
            className={`w-full ${fieldClass}`}
          />

          {splitItems.map((item, index) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-2 rounded-xl border border-line p-3 md:grid-cols-12"
            >
              <input
                value={item.title}
                onChange={(event) =>
                  updateSplitItem(item.id, { title: event.target.value })
                }
                aria-label={t('rsip.rsipSplitModeSection.rowTitleLabel', {
                  number: index + 1,
                })}
                placeholder={t('rsip.rsipSplitModeSection.subPolicyTitle')}
                className={`md:col-span-4 ${fieldClass}`}
              />
              <input
                value={item.rule}
                onChange={(event) =>
                  updateSplitItem(item.id, { rule: event.target.value })
                }
                aria-label={t('rsip.rsipSplitModeSection.rowRuleLabel', {
                  number: index + 1,
                })}
                placeholder={t('rsip.rsipSplitModeSection.subPolicyRule')}
                className={`md:col-span-5 ${fieldClass}`}
              />
              <label className="inline-flex items-center gap-2 text-xs text-body md:col-span-2 md:justify-center">
                <input
                  type="checkbox"
                  checked={item.isPassive}
                  onChange={(event) =>
                    updateSplitItem(item.id, {
                      isPassive: event.target.checked,
                    })
                  }
                />
                {t('rsip.rsipSplitModeSection.passive')}
              </label>
              <button
                type="button"
                onClick={() => removeSplitItem(item.id)}
                aria-label={t('rsip.rsipSplitModeSection.removeRow', {
                  number: index + 1,
                })}
                className="focus-ring flex h-9 w-9 items-center justify-center justify-self-end rounded-lg text-muted hover:bg-surface-subtle hover:text-ink md:col-span-1"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={onAddSplitRow}
            className="focus-ring rounded-lg border border-dashed border-line-strong px-3 py-1.5 text-xs text-body hover:bg-surface-subtle"
          >
            {t('rsip.rsipSplitModeSection.addSubPolicy')}
          </button>

          <p className="text-xs text-muted">
            {parentTitle
              ? t('rsip.rsipSplitModeSection.goesUnder', {
                  title: parentTitle,
                })
              : t('rsip.rsipSplitModeSection.goesTopLevel')}
          </p>
          {overStrictLimit && (
            <p
              role="status"
              className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-200"
            >
              {t('rsip.rsipSplitModeSection.strictKeepOne')}
            </p>
          )}

          <button
            type="button"
            onClick={onSubmitSplit}
            disabled={!canSubmit}
            className={`rounded-xl px-4 py-2 text-sm font-medium ${
              canSubmit
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'cursor-not-allowed bg-surface-strong text-gray-500 dark:text-slate-500'
            }`}
          >
            {t('rsip.rsipSplitModeSection.addThese', {
              count: Math.max(filledCount, 1),
            })}
          </button>
        </div>
      )}
    </section>
  );
}
