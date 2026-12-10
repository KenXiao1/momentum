import { useI18n } from '../../i18n';
import { Ban, Check, CheckCircle2, Shield } from 'lucide-react';
import type { RSIPNode, RSIPNodeGroup } from '../../types';
import { getDailyStatus } from '../../domain/rsip';
import { getViolationDescendants } from '../../hooks/domains/rsip/viewInteractionRules';
import { RSIPPhaseBadge } from './RSIPPhaseBadge';
import { RSIPPhaseProgress } from './RSIPPhaseProgress';

interface RSIPTodayListProps {
  nodes: RSIPNode[];
  groups: RSIPNodeGroup[];
  now: Date;
  onMarkExecuted: (nodeId: string) => void;
  onMarkViolated: (node: RSIPNode) => void;
  onReinforce?: (nodeId: string) => void;
}

/**
 * Strict mode's daily check: only the policies with nothing on record today,
 * each with what keeping or breaking it means.
 */
export function RSIPTodayList({
  nodes,
  groups,
  now,
  onMarkExecuted,
  onMarkViolated,
  onReinforce,
}: RSIPTodayListProps) {
  const { t } = useI18n();
  const pending = nodes.filter(
    (node) => getDailyStatus(node, now) === 'pending',
  );
  const keptCount = nodes.filter(
    (node) => getDailyStatus(node, now) === 'executed',
  ).length;

  const consequence = (node: RSIPNode) => {
    const level = node.reinforcementLevel ?? 0;
    if (level > 0) {
      return t('rsip.rsipTodayList.violationAbsorbed', { level });
    }
    const others = getViolationDescendants(nodes, node.id, groups).length;
    return others > 0
      ? t('rsip.rsipTodayList.violationRemovesBranch', { count: others })
      : t('rsip.rsipTodayList.violationRemovesOne');
  };

  return (
    <section aria-labelledby="rsip-today-heading" className="mt-8">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="rsip-today-heading"
          className="text-xl font-bold text-gray-900 dark:text-white"
        >
          {t('rsip.rsipTodayList.heading')}
        </h2>
        <p className="font-chinese text-sm text-gray-600 dark:text-slate-400">
          {t('rsip.rsipTodayList.summary', {
            pending: pending.length,
            kept: keptCount,
          })}
        </p>
      </div>

      {pending.length === 0 ? (
        <p className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 font-chinese text-sm text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
          <CheckCircle2 size={18} aria-hidden="true" />
          {t('rsip.rsipTodayList.allDone')}
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pending.map((node) => {
            const phase = node.stabilityPhase ?? 'E0';
            return (
              <li
                key={node.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-white/5"
              >
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="flex min-w-0 items-start gap-2 font-medium wrap-break-word text-slate-900 dark:text-white">
                    <span aria-hidden="true" className="shrink-0 text-xl">
                      {node.emoji || '📜'}
                    </span>
                    <span>{node.title}</span>
                  </h3>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {(node.reinforcementLevel ?? 0) > 0 && (
                      <span
                        title={t('rsip.rsipTodayList.reinforcementHint')}
                        className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300"
                      >
                        <Shield size={12} aria-hidden="true" />+
                        {node.reinforcementLevel}
                      </span>
                    )}
                    <RSIPPhaseBadge phase={phase} size="sm" />
                  </div>
                </div>

                <p className="mb-3 font-chinese text-sm wrap-break-word text-slate-700 dark:text-white/60">
                  {node.rule}
                </p>

                <RSIPPhaseProgress node={node} now={now} />

                <p className="mt-2 font-chinese text-xs text-slate-500 dark:text-white/40">
                  {consequence(node)}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onMarkExecuted(node.id)}
                    className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 font-medium text-white shadow-xs transition hover:bg-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200 dark:shadow-none dark:hover:bg-emerald-500/30"
                  >
                    <Check size={18} aria-hidden="true" />
                    {t('rsip.rsipTodayList.kept')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onMarkViolated(node)}
                    className="focus-ring flex items-center justify-center gap-1.5 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-500/40 dark:text-red-300 dark:hover:bg-red-900/30"
                  >
                    <Ban size={16} aria-hidden="true" />
                    {t('rsip.rsipNodeCard.violate')}
                  </button>
                  {onReinforce && phase === 'E2' && (
                    <button
                      type="button"
                      onClick={() => onReinforce(node.id)}
                      title={t('rsip.rsipTodayList.reinforcementHint')}
                      className="focus-ring rounded-xl bg-amber-500/20 px-3 py-2.5 text-sm font-medium text-amber-700 transition hover:bg-amber-500/30 dark:text-amber-300 dark:hover:bg-amber-500/40"
                    >
                      {t('rsip.rsipTodayList.reinforce')}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
