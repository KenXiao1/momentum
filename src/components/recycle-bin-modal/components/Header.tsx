import { type Translator } from '../../../i18n';
import React from 'react';
import { Trash2, X } from 'lucide-react';

interface HeaderProps {
  deletedChainsCount: number;
  language: 'zh' | 'en';
  t: Translator;
  onClose: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  deletedChainsCount,
  t,
  onClose,
}) => {
  const subtitle =
    deletedChainsCount === 1
      ? t('counts.recycleItem', { count: deletedChainsCount })
      : t('counts.recycleItems', { count: deletedChainsCount });

  return (
    <div className="flex items-center justify-between border-b border-line p-8">
      <div className="flex items-center space-x-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-subtle">
          <Trash2 size={20} className="text-body" />
        </div>
        <div>
          <h2
            id="recycle-bin-modal-title"
            className="text-2xl font-bold text-ink"
          >
            {t('dashboard.dashboardChainsSection.recycleBin')}
          </h2>
          <p className="font-mono text-sm text-muted">{subtitle}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={t('accountModal.close')}
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-subtle transition-colors hover:bg-surface-strong"
      >
        <X size={24} className="text-body" />
      </button>
    </div>
  );
};
