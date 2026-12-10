import React from 'react';
import { ListChecks, Settings } from 'lucide-react';

import { NotificationToggle } from '../NotificationToggle';
import { ThemeToggle } from '../ThemeToggle';

interface DashboardTopBarProps {
  settingsTitle: string;
  settingsButtonText: string;
  onShowAccountModal: () => void;
  ruleManagerTitle: string;
  onShowRuleManager: () => void;
}

const DashboardTopBarComponent: React.FC<DashboardTopBarProps> = ({
  settingsTitle,
  settingsButtonText,
  onShowAccountModal,
  ruleManagerTitle,
  onShowRuleManager,
}) => (
  <div
    data-testid="dashboard-topbar"
    className="mb-8 flex items-center justify-end gap-2"
  >
    <button
      type="button"
      onClick={onShowRuleManager}
      aria-label={ruleManagerTitle}
      className="focus-ring flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface/80 px-3 py-2 text-body transition-colors hover:border-line-strong hover:bg-white"
    >
      <ListChecks size={18} aria-hidden="true" />
      <span className="hidden text-sm sm:inline">{ruleManagerTitle}</span>
    </button>
    <button
      type="button"
      onClick={onShowAccountModal}
      aria-label={settingsTitle}
      className="focus-ring flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface/80 px-3 py-2 text-body transition-colors hover:border-line-strong hover:bg-white"
    >
      <Settings size={18} aria-hidden="true" />
      <span className="hidden text-sm sm:inline">{settingsButtonText}</span>
    </button>
    <NotificationToggle placement="topbar" />
    <ThemeToggle />
  </div>
);

export const DashboardTopBar = React.memo(DashboardTopBarComponent);

DashboardTopBar.displayName = 'DashboardTopBar';
