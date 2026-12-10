import { type Translator } from '../../i18n';
import React from 'react';
import { Download, Link, Plus, TreePine } from 'lucide-react';
import { Button } from '../Button';

interface DashboardEmptyStateProps {
  onCreateChain: () => void;
  onShowImportExport: () => void;
  onOpenRSIP?: () => void;
  t: Translator;
}

const DashboardEmptyStateComponent: React.FC<DashboardEmptyStateProps> = ({
  onCreateChain,
  onShowImportExport,
  onOpenRSIP,
  t,
}) => (
  <div data-testid="dashboard-empty-state" className="py-12 sm:py-20">
    <div className="mx-auto max-w-2xl border-l-2 border-primary-500 pl-6 sm:pl-8">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300">
        <Link size={24} />
      </div>
      <h2 className="mb-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {t('dashboard.dashboardEmptyState.createYourFirstChain')}
      </h2>
      <p className="mb-7 max-w-xl leading-7 text-body">
        {t('dashboard.dashboardEmptyState.aChainRepresentsATaskYouWantToKeep')}
      </p>
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <Button
          size="lg"
          onClick={onCreateChain}
          aria-label={t('dashboard.dashboardEmptyState.createChain')}
        >
          <Plus size={18} aria-hidden="true" />
          <span className="font-semibold">
            {t('dashboard.dashboardEmptyState.createChain')}
          </span>
        </Button>
        <button
          type="button"
          onClick={onShowImportExport}
          aria-label={t('dashboard.dashboardChainsSection.data')}
          className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-body transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          <Download size={16} aria-hidden="true" />
          <span className="font-medium">
            {t('dashboard.dashboardChainsSection.data')}
          </span>
        </button>
        {onOpenRSIP && (
          <button
            type="button"
            onClick={onOpenRSIP}
            aria-label={t('dashboard.dashboardChainsSection.rsipTree')}
            className="focus-ring flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-body transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-900/20 dark:hover:text-emerald-300"
          >
            <TreePine size={16} aria-hidden="true" />
            <span className="font-medium">
              {t('dashboard.dashboardChainsSection.rsipTree')}
            </span>
          </button>
        )}
      </div>
    </div>
  </div>
);

export const DashboardEmptyState = React.memo(DashboardEmptyStateComponent);

DashboardEmptyState.displayName = 'DashboardEmptyState';
