import { type Translator } from '../../i18n';
import React from 'react';
import { Download, Layers, Plus, Trash2, TreePine } from 'lucide-react';

import type { ChainTag, ChainTreeNode, ScheduledSession } from '../../types';
import { TagFilterBar } from '../chain-tags/TagFilterBar';
import { VirtualizedChainList } from '../VirtualizedChainList';
import { Button } from '../Button';

interface DashboardChainsSectionProps {
  /** The top-level chains the tag filter lets through. */
  topLevelChains: ChainTreeNode[];
  totalCount: number;
  tagFilterUsage: { tag: ChainTag; count: number }[];
  selectedTagIds: readonly string[];
  onToggleTagFilter: (tagId: string) => void;
  onClearTagFilter: () => void;
  recycleBinCount: number;
  getScheduledSession: (chainId: string) => ScheduledSession | undefined;
  onStartChain: (chainId: string) => void;
  onScheduleChain: (chainId: string) => void;
  onViewChainDetail: (chainId: string) => void;
  onCancelScheduledSession?: (chainId: string) => void;
  onCompleteBooking?: (chainId: string) => void;
  onDeleteChain: (chainId: string) => void;
  onShowRecycleBin: () => void;
  onShowImportExport: () => void;
  onOpenRSIP?: () => void;
  onCreateChain: () => void;
  onCreateTaskGroup?: () => void;
  t: Translator;
}

const DashboardChainsSectionComponent: React.FC<
  DashboardChainsSectionProps
> = ({
  topLevelChains,
  totalCount,
  tagFilterUsage,
  selectedTagIds,
  onToggleTagFilter,
  onClearTagFilter,
  recycleBinCount,
  getScheduledSession,
  onStartChain,
  onScheduleChain,
  onViewChainDetail,
  onCancelScheduledSession,
  onCompleteBooking,
  onDeleteChain,
  onShowRecycleBin,
  onShowImportExport,
  onOpenRSIP,
  onCreateChain,
  onCreateTaskGroup,
  t,
}) => (
  <div className="">
    <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <h2 className="mb-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {t('dashboard.dashboardChainsSection.yourTaskChains')}
        </h2>
        <p className="text-sm text-muted">
          {t(
            'dashboard.dashboardChainsSection.chooseWhatYouWantToMoveForwardNow',
          )}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={onCreateChain}
          aria-label={t('dashboard.dashboardChainsSection.newChain')}
          className="shrink-0"
        >
          <Plus size={16} aria-hidden="true" />
          <span className="font-semibold">
            {t('dashboard.dashboardChainsSection.newChain')}
          </span>
        </Button>
        {onCreateTaskGroup && (
          <Button
            variant="secondary"
            onClick={onCreateTaskGroup}
            aria-label={t('dashboard.dashboardChainsSection.newGroup')}
            className="shrink-0"
          >
            <Layers size={16} aria-hidden="true" />
            <span>{t('dashboard.dashboardChainsSection.newGroup')}</span>
          </Button>
        )}
        <button
          type="button"
          onClick={onShowRecycleBin}
          aria-label={t('dashboard.dashboardChainsSection.recycleBin')}
          className="focus-ring relative flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          <Trash2 size={16} aria-hidden="true" />
          <span className="font-medium">
            {t('dashboard.dashboardChainsSection.recycleBin')}
          </span>
          {recycleBinCount > 0 && (
            <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
              {recycleBinCount > 99 ? '99+' : recycleBinCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={onShowImportExport}
          aria-label={t('dashboard.dashboardChainsSection.data')}
          className="focus-ring flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          <Download size={16} aria-hidden="true" />
          <span className="font-medium">
            {t('dashboard.dashboardChainsSection.data')}
          </span>
        </button>
        <button
          type="button"
          onClick={onOpenRSIP}
          aria-label={t('dashboard.dashboardChainsSection.rsipTree')}
          className="focus-ring flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-900/20 dark:hover:text-emerald-300"
        >
          <TreePine size={16} aria-hidden="true" />
          <span className="font-medium">
            {t('dashboard.dashboardChainsSection.rsipTree')}
          </span>
        </button>
      </div>
    </div>

    {tagFilterUsage.length > 0 && (
      <TagFilterBar
        usage={tagFilterUsage}
        selectedIds={selectedTagIds}
        shownCount={topLevelChains.length}
        totalCount={totalCount}
        onToggle={onToggleTagFilter}
        onClear={onClearTagFilter}
        t={t}
      />
    )}

    {topLevelChains.length === 0 && selectedTagIds.length > 0 ? (
      <div className="rounded-2xl border border-dashed border-line-strong p-8 text-center">
        <p className="mb-3 text-sm text-body">
          {t('chainTags.filter.noMatches')}
        </p>
        <button
          type="button"
          onClick={onClearTagFilter}
          className="focus-ring rounded-xl px-3 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50 dark:text-primary-300 dark:hover:bg-slate-800"
        >
          {t('chainTags.filter.clear')}
        </button>
      </div>
    ) : (
      <VirtualizedChainList
        topLevelChains={topLevelChains}
        getScheduledSession={getScheduledSession}
        onStartChain={onStartChain}
        onScheduleChain={onScheduleChain}
        onViewDetail={onViewChainDetail}
        onCancelScheduledSession={onCancelScheduledSession}
        onCompleteBooking={onCompleteBooking}
        onDelete={onDeleteChain}
      />
    )}
  </div>
);

export const DashboardChainsSection = React.memo(
  DashboardChainsSectionComponent,
);

DashboardChainsSection.displayName = 'DashboardChainsSection';
