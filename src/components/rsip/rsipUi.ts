import type { Translator } from '../../i18n';
import { translate } from '../../i18n/translate';
import type { RSIPNodeGroup, RSIPStabilityPhase } from '../../types';

/** Growth stages, matching the stage table in docs/features/DOMAIN_RSIP.md. */
export const RSIP_PHASE_ICON: Record<RSIPStabilityPhase, string> = {
  E0: '🌱',
  E1: '🌿',
  E2: '🌳',
};

export function getPhaseLabel(t: Translator, phase: RSIPStabilityPhase) {
  if (phase === 'E2') return t('rsip.rsipPhaseBadge.internalized');
  if (phase === 'E1') return t('rsip.rsipPhaseBadge.stable');
  return t('rsip.rsipPhaseBadge.new');
}

export const DEFAULT_RSIP_TYPE = 'policy';

export const rsipTypeEmojiMap: Record<string, string> = {
  policy: '📜',
  habit: '🔄',
  reward: '🌟',
  penalty: '❌',
  ritual: '🧘',
  goal: '🏁',
  trigger: '➡️',
  reminder: '⏰',
};

/** A group as a choice: its name and how many violations it can still take. */
export function groupOptionLabel(group: RSIPNodeGroup, t: Translator): string {
  const remaining = Math.max(
    0,
    group.faultTolerance - (group.faultToleranceUsed ?? 0),
  );
  const label = t('rsip.rsipForm.groupOption', {
    title: group.title,
    remaining,
  });
  return group.emoji ? `${group.emoji} ${label}` : label;
}

export function getRsipTypeLabel(language: string, type: string): string {
  const locale = language === 'zh' ? 'zh' : 'en';
  const labels: Record<string, string> = {
    policy: translate(locale, 'rsip.type.policy'),
    habit: translate(locale, 'rsip.type.habit'),
    reward: translate(locale, 'rsip.type.reward'),
    penalty: translate(locale, 'rsip.type.penalty'),
    ritual: translate(locale, 'rsip.type.ritual'),
    goal: translate(locale, 'rsip.type.goal'),
    trigger: translate(locale, 'rsip.type.trigger'),
    reminder: translate(locale, 'rsip.type.reminder'),
  };
  return Object.prototype.hasOwnProperty.call(labels, type)
    ? labels[type]
    : type;
}

export const rsipTypeColorMap: Record<
  string,
  {
    badge: string;
    ring: string;
    bg: string;
    border: string;
  }
> = {
  policy: {
    badge: 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-200',
    ring: 'ring-gray-400 dark:ring-gray-500',
    bg: 'bg-gray-100 dark:bg-slate-800',
    border: 'border-gray-300 dark:border-slate-600',
  },
  habit: {
    badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200',
    ring: 'ring-blue-400 dark:ring-blue-600',
    bg: 'bg-blue-100 dark:bg-blue-900/40',
    border: 'border-blue-300 dark:border-blue-700',
  },
  reward: {
    badge:
      'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200',
    ring: 'ring-yellow-400 dark:ring-yellow-600',
    bg: 'bg-yellow-100 dark:bg-yellow-900/40',
    border: 'border-yellow-300 dark:border-yellow-700',
  },
  penalty: {
    badge: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200',
    ring: 'ring-red-400 dark:ring-red-600',
    bg: 'bg-red-100 dark:bg-red-900/40',
    border: 'border-red-300 dark:border-red-700',
  },
  ritual: {
    badge: 'bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-200',
    ring: 'ring-pink-400 dark:ring-pink-600',
    bg: 'bg-pink-100 dark:bg-pink-900/40',
    border: 'border-pink-300 dark:border-pink-700',
  },
  goal: {
    badge:
      'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-200',
    ring: 'ring-emerald-400 dark:ring-emerald-600',
    bg: 'bg-emerald-100 dark:bg-emerald-900/40',
    border: 'border-emerald-300 dark:border-emerald-700',
  },
  trigger: {
    badge:
      'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200',
    ring: 'ring-indigo-400 dark:ring-indigo-600',
    bg: 'bg-indigo-100 dark:bg-indigo-900/40',
    border: 'border-indigo-300 dark:border-indigo-700',
  },
  reminder: {
    badge:
      'bg-violet-100 dark:bg-violet-900/20 text-violet-800 dark:text-violet-200',
    ring: 'ring-violet-400 dark:ring-violet-600',
    bg: 'bg-violet-100 dark:bg-violet-900/40',
    border: 'border-violet-300 dark:border-violet-700',
  },
};
