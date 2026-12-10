import { type Translator } from '../../i18n';
import React from 'react';
import {
  Ban,
  Check,
  Clock,
  CornerDownRight,
  Pencil,
  Play,
  X,
} from 'lucide-react';
import type { RSIPStabilityPhase, RSIPTreeNode } from '../../types';
import type { RSIPDailyStatus } from '../../domain/rsip';
import {
  DEFAULT_RSIP_TYPE,
  getPhaseLabel,
  RSIP_PHASE_ICON,
  rsipTypeColorMap,
  rsipTypeEmojiMap,
} from './rsipUi';

interface RSIPNodeCardProps {
  node: RSIPTreeNode;
  style: React.CSSProperties;
  setNodeRef: (el: HTMLDivElement | null) => void;
  isHighlighted: boolean;
  isPinned: boolean;
  isInvalidParentTarget: boolean;
  isReparentingSelected: boolean;
  onCardClick: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onToggleReparent: () => void;
  onMarkFailed: () => void;
  onEdit: () => void;
  /** Strict mode only: today's record and the stage the policy is in. */
  daily?: {
    status: RSIPDailyStatus;
    phase: RSIPStabilityPhase;
    /** Consecutive days to the next stage; null once internalized. */
    remainingDays: number | null;
    onMarkExecuted: () => void;
  };
  timer: {
    isRunning: boolean;
    remainingMs: number;
    minutes: number;
    onStart: () => void;
    onStop: () => void;
  };
  formatRemaining: (ms: number) => string;
  formatMinutesLabel: (minutes: number) => string;
  t: Translator;
}

type DailyInfo = NonNullable<RSIPNodeCardProps['daily']>;

/** Strict mode: the stage, the days to the next one, and today's record. */
function DailyRow({ daily, t }: { daily: DailyInfo; t: Translator }) {
  if (daily.status === 'pending') {
    return (
      <DailyRowFrame daily={daily} t={t}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            daily.onMarkExecuted();
          }}
          title={t('rsip.rsipNodeCard.keptHint')}
          className="focus-ring inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-600 px-2 py-1 text-xs font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-100 dark:hover:bg-emerald-500/40"
        >
          <Check size={12} aria-hidden="true" />
          {t('rsip.rsipNodeCard.kept')}
        </button>
      </DailyRowFrame>
    );
  }
  const kept = daily.status === 'executed';
  return (
    <DailyRowFrame daily={daily} t={t}>
      <span
        className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium ${kept ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200' : 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-200'}`}
      >
        {kept ? (
          <Check size={12} aria-hidden="true" />
        ) : (
          <Ban size={12} aria-hidden="true" />
        )}
        {kept
          ? t('rsip.rsipNodeCard.keptToday')
          : t('rsip.rsipNodeCard.violatedToday')}
      </span>
    </DailyRowFrame>
  );
}

function DailyRowFrame({
  daily,
  t,
  children,
}: {
  daily: DailyInfo;
  t: Translator;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3 flex items-center justify-between gap-2 border-t border-black/5 pt-3 dark:border-white/10">
      <span className="min-w-0 truncate font-chinese text-xs text-gray-600 dark:text-slate-400">
        <span aria-hidden="true">{RSIP_PHASE_ICON[daily.phase]}</span>{' '}
        {getPhaseLabel(t, daily.phase)}
        {daily.remainingDays !== null &&
          ` · ${t('rsip.rsipNodeCard.daysToNext', { days: daily.remainingDays })}`}
      </span>
      {children}
    </div>
  );
}

export const RSIPNodeCard: React.FC<RSIPNodeCardProps> = ({
  node,
  style,
  setNodeRef,
  isHighlighted,
  isPinned,
  isInvalidParentTarget,
  isReparentingSelected,
  onCardClick,
  onHoverStart,
  onHoverEnd,
  onToggleReparent,
  onMarkFailed,
  onEdit,
  daily,
  timer,
  formatRemaining,
  formatMinutesLabel,
  t,
}) => {
  const ntype = node.type || 'policy';
  const color = rsipTypeColorMap[ntype] || rsipTypeColorMap.policy;

  const baseZ = Number(style.top) || 0;
  let zIndex = 10 + Math.floor(baseZ / 10);
  if (isHighlighted) zIndex = 70;
  if (isPinned) zIndex = 80;
  if (isReparentingSelected) zIndex = 90;

  const highlightClass = isHighlighted
    ? `ring-2 ${color.ring} scale-105 shadow-2xl`
    : '';
  const cursorClass = isInvalidParentTarget
    ? 'opacity-40 saturate-50 cursor-not-allowed'
    : 'cursor-pointer';
  const reparentClass = isReparentingSelected
    ? 'ring-2 ring-emerald-400 dark:ring-emerald-500 shadow-2xl'
    : '';
  const reparentLabel = isReparentingSelected
    ? t('rsip.rsipNodeCard.cancelReparent')
    : t('rsip.rsipNodeCard.changeParent');
  const iconButtonClass =
    'rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100';
  const className = `rsip-node absolute w-64 rounded-2xl p-4 backdrop-blur-sm shadow-lg transition duration-300 transform-gpu ${color.bg} ${color.border} ${highlightClass} ${cursorClass} ${reparentClass}`;

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, zIndex }}
      onClick={onCardClick}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      role="button"
      tabIndex={0}
      aria-label={`${node.emoji || '📌'} ${node.title}`}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onCardClick();
        }
      }}
      className={className}
    >
      <div className="flex items-start space-x-3">
        <div className="pt-1 text-3xl leading-none" aria-hidden>
          {node.emoji || rsipTypeEmojiMap[DEFAULT_RSIP_TYPE]}
        </div>
        <div className="flex-1">
          <h4 className="text-md rsip-title-clamp font-chinese font-bold text-gray-900 dark:text-slate-100">
            {node.title}
          </h4>
          <p className="rsip-rule-clamp mt-1 font-chinese text-xs text-gray-600 dark:text-slate-400">
            {node.rule}
          </p>
        </div>
      </div>
      {daily && <DailyRow daily={daily} t={t} />}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          {node.useTimer && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (timer.isRunning) {
                  timer.onStop();
                } else {
                  timer.onStart();
                }
              }}
              className={`inline-flex items-center rounded-xl px-2 py-1 text-xs transition-colors ${timer.isRunning ? 'animate-pulse bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300 dark:hover:bg-emerald-900/40'}`}
            >
              {timer.isRunning ? (
                <>
                  <Clock size={12} className="mr-1" />{' '}
                  {formatRemaining(timer.remainingMs)}
                </>
              ) : (
                <>
                  <Play size={12} className="mr-1" />{' '}
                  {formatMinutesLabel(timer.minutes)}
                </>
              )}
            </button>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className={iconButtonClass}
            title={t('rsip.rsipNodeCard.editHint')}
            aria-label={t('rsip.rsipNodeCard.edit')}
          >
            <Pencil size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleReparent();
            }}
            className={`${iconButtonClass} ${isReparentingSelected ? 'bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-slate-200' : ''}`}
            title={reparentLabel}
            aria-label={reparentLabel}
          >
            {isReparentingSelected ? (
              <X size={14} aria-hidden="true" />
            ) : (
              <CornerDownRight size={14} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMarkFailed();
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 dark:border-red-500/40 dark:text-red-300 dark:hover:bg-red-900/30"
            title={t('rsip.rsipNodeCard.violateHint')}
          >
            <Ban size={12} aria-hidden="true" />
            {t('rsip.rsipNodeCard.violate')}
          </button>
        </div>
      </div>
    </div>
  );
};
