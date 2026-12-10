import { useI18n } from '../../i18n';
import type { RSIPNode, RSIPStabilityPhase } from '../../types';
import { getCurrentStreak, getPhaseOutlook } from '../../domain/rsip';
import { getPhaseLabel } from './rsipUi';

interface RSIPPhaseProgressProps {
  node: RSIPNode;
  now: Date;
}

const PHASE_GRADIENT_CLASS: Record<RSIPStabilityPhase, string> = {
  E0: 'bg-linear-to-r from-slate-400 to-blue-500',
  E1: 'bg-linear-to-r from-blue-500 to-emerald-500',
  E2: 'bg-linear-to-r from-emerald-500 to-emerald-400',
};

/** "N more days in a row to reach <phase>", with a bar for the streak so far. */
export function RSIPPhaseProgress({ node, now }: RSIPPhaseProgressProps) {
  const { t } = useI18n();
  const phase = node.stabilityPhase ?? 'E0';
  const outlook = getPhaseOutlook(node, now);
  const streak = getCurrentStreak(node, now);
  const goal = outlook ? streak + outlook.remainingDays : 1;
  const progress = outlook ? Math.round((streak / goal) * 100) : 100;

  return (
    <div className="space-y-1.5">
      <p className="font-chinese text-xs text-slate-600 dark:text-white/60">
        {outlook
          ? t('rsip.rsipPhaseProgress.toNextPhase', {
              days: outlook.remainingDays,
              phase: getPhaseLabel(t, outlook.nextPhase),
            })
          : t('rsip.rsipPhaseProgress.internalized')}
        {outlook && streak > 0 && (
          <span className="text-slate-500 dark:text-white/40">
            {' '}
            · {t('rsip.rsipPhaseProgress.streak', { days: streak })}
          </span>
        )}
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-label={t('rsip.rsipPhaseProgress.label')}
        className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 ${PHASE_GRADIENT_CLASS[phase]}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
