import { useI18n } from '../../i18n';
import type { RSIPStabilityPhase } from '../../types';
import { getPhaseLabel, RSIP_PHASE_ICON } from './rsipUi';

interface RSIPPhaseBadgeProps {
  phase: RSIPStabilityPhase;
  size?: 'sm' | 'md';
}

const PHASE_CLASS: Record<RSIPStabilityPhase, string> = {
  E0: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-gray-500/20 dark:text-gray-200 dark:border-gray-500/30',
  E1: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/20 dark:text-blue-200 dark:border-blue-500/30',
  E2: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-500/30',
};

export function RSIPPhaseBadge({ phase, size = 'md' }: RSIPPhaseBadgeProps) {
  const { t } = useI18n();
  const hints = {
    E0: t('rsip.rsipPhaseBadge.newHint'),
    E1: t('rsip.rsipPhaseBadge.stableHint'),
    E2: t('rsip.rsipPhaseBadge.internalizedHint'),
  };
  const sizeClasses =
    size === 'sm' ? 'px-2 py-0.5 text-xs gap-1' : 'px-2.5 py-1 text-xs gap-1.5';

  return (
    <span
      title={hints[phase]}
      className={`inline-flex shrink-0 items-center rounded-full border font-medium whitespace-nowrap ${PHASE_CLASS[phase]} ${sizeClasses}`}
    >
      <span aria-hidden>{RSIP_PHASE_ICON[phase]}</span>
      <span>{getPhaseLabel(t, phase)}</span>
    </span>
  );
}
