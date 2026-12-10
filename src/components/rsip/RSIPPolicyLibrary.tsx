import { useId, useMemo, useState } from 'react';
import type { RSIPLibraryEntry, RSIPTreeNode } from '../../types';
import { useI18n } from '../../i18n';

interface RSIPPolicyLibraryProps {
  entries: RSIPLibraryEntry[];
  tree: RSIPTreeNode[];
  onRestore: (entryId: string, parentId?: string) => void | Promise<void>;
}

interface ParentOption {
  id: string;
  title: string;
  label: string;
}

const TOP_LEVEL = '';

function flattenTree(tree: RSIPTreeNode[]): ParentOption[] {
  const options: ParentOption[] = [];
  const walk = (node: RSIPTreeNode) => {
    options.push({
      id: node.id,
      title: node.title,
      label: `${'  '.repeat(node.depth)}${node.title}`,
    });
    node.children.forEach(walk);
  };
  tree.forEach(walk);
  return options;
}

/** The entry's original parent, if that node is still in the tree. */
function liveOriginalParent(
  entry: RSIPLibraryEntry,
  optionsById: ReadonlyMap<string, ParentOption>,
): ParentOption | undefined {
  return entry.originalParentId
    ? optionsById.get(entry.originalParentId)
    : undefined;
}

export function RSIPPolicyLibrary({
  entries,
  tree,
  onRestore,
}: RSIPPolicyLibraryProps) {
  const { t } = useI18n();
  const selectIdPrefix = useId();
  // Only choices the user made; TOP_LEVEL is a choice too.
  const [parentSelections, setParentSelections] = useState<
    Record<string, string>
  >({});

  const parentOptions = useMemo(() => flattenTree(tree), [tree]);
  const optionsById = useMemo(
    () => new Map(parentOptions.map((option) => [option.id, option])),
    [parentOptions],
  );
  // A choice whose node has left the tree falls back to the default.
  const selectedParent = (entry: RSIPLibraryEntry): string => {
    const chosen = parentSelections[entry.id];
    if (chosen === TOP_LEVEL || (chosen && optionsById.has(chosen))) {
      return chosen;
    }
    return liveOriginalParent(entry, optionsById)?.id ?? TOP_LEVEL;
  };
  const sortedEntries = useMemo(
    () =>
      [...entries].sort(
        (a, b) => b.lastActiveAt.getTime() - a.lastActiveAt.getTime(),
      ),
    [entries],
  );

  if (sortedEntries.length === 0) {
    return (
      <div className="bento-card">
        <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-slate-100">
          {t('rsip.rsipPolicyLibrary.policyLibrary')}
        </h2>
        <p className="text-sm text-gray-600 dark:text-slate-300">
          {t(
            'rsip.rsipPolicyLibrary.noArchivedPoliciesYetRemovedNodesWillBeStored',
          )}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bento-card">
        <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-slate-100">
          {t('rsip.rsipPolicyLibrary.policyLibrary')}
        </h2>
        <p className="text-sm text-gray-600 dark:text-slate-300">
          {t(
            'rsip.rsipPolicyLibrary.archivedEntriesPreserveInternalizationProgressAndCanBeRestored',
          )}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sortedEntries.map((entry) => {
          const progress = Math.max(
            0,
            Math.min(100, entry.internalizationProgress),
          );
          const statusText = t('rsip.rsipPolicyLibrary.status', {
            progress,
            days: entry.cumulativeExecutionDays,
            times: entry.timesUsed,
          });
          const originalParent = liveOriginalParent(entry, optionsById);
          const goneParentTitle =
            entry.originalParentId && !originalParent
              ? entry.originalParentTitle
              : undefined;
          const selected = selectedParent(entry);

          return (
            <div
              key={entry.id}
              className="rounded-2xl border border-gray-200 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/60"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-lg">{entry.emoji || '🧭'}</span>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100">
                  {entry.title}
                </h3>
              </div>

              <p className="mb-3 text-sm text-gray-600 dark:text-slate-300">
                {entry.rule}
              </p>

              <div className="mb-2 h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700">
                <div
                  className="h-2 rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mb-3 text-xs text-gray-600 dark:text-slate-400">
                {statusText}
              </p>

              <label
                htmlFor={`${selectIdPrefix}-${entry.id}`}
                className="mb-1 block text-xs text-gray-600 dark:text-slate-400"
              >
                {t('rsip.rsipPolicyLibrary.restoreTo')}
              </label>
              <div className="flex items-center gap-2">
                <select
                  id={`${selectIdPrefix}-${entry.id}`}
                  value={selected}
                  onChange={(event) =>
                    setParentSelections((prev) => ({
                      ...prev,
                      [entry.id]: event.target.value,
                    }))
                  }
                  className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                >
                  {originalParent && (
                    <option value={originalParent.id}>
                      {t('rsip.rsipPolicyLibrary.originalParent', {
                        title: originalParent.title,
                      })}
                    </option>
                  )}
                  <option value={TOP_LEVEL}>
                    {t('rsip.rsipPolicyLibrary.restoreAsNewRoot')}
                  </option>
                  {parentOptions
                    .filter((option) => option.id !== originalParent?.id)
                    .map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                </select>

                <button
                  type="button"
                  onClick={() =>
                    void onRestore(entry.id, selected || undefined)
                  }
                  className="shrink-0 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition hover:bg-emerald-700"
                >
                  {t('deletedChainCard.restore')}
                </button>
              </div>
              {goneParentTitle && (
                <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
                  {t('rsip.rsipPolicyLibrary.originalParentGone', {
                    title: goneParentTitle,
                  })}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
