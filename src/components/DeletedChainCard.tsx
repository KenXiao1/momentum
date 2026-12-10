import React from 'react';
import { DeletedChain } from '../types';
import { getChainTypeConfig } from '../utils/chain-tree';
import { Icon } from '../utils/iconMap';
import { RotateCcw, Trash2, CheckSquare, Square } from 'lucide-react';
import { useI18n } from '../i18n';
import { useChainTagsOf } from './chain-tags/ChainTagsContext';
import { TagChips } from './chain-tags/TagChips';

interface DeletedChainCardProps {
  chain: DeletedChain;
  isSelected: boolean;
  onSelect: (chainId: string, selected: boolean) => void;
  onRestore: (chainId: string) => void;
  onPermanentDelete: (chainId: string) => void;
  deletedTimeText: string;
}

export const DeletedChainCard: React.FC<DeletedChainCardProps> = ({
  chain,
  isSelected,
  onSelect,
  onRestore,
  onPermanentDelete,
  deletedTimeText,
}) => {
  const { language, t } = useI18n();
  const typeConfig = getChainTypeConfig(chain.type, language);
  const tags = useChainTagsOf(chain);

  const handleSelectToggle = () => {
    onSelect(chain.id, !isSelected);
  };

  return (
    <div
      className={`relative cursor-pointer overflow-hidden rounded-2xl border-2 shadow-lg transition duration-300 ${
        isSelected
          ? 'scale-[1.02] border-blue-400 bg-blue-50 shadow-blue-200 dark:border-blue-500 dark:bg-blue-900/20 dark:shadow-blue-900/30'
          : 'border-line bg-surface opacity-80 hover:border-line-strong hover:opacity-100'
      } `}
      onClick={handleSelectToggle}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelectToggle();
        }
      }}
    >
      {/* Selection Indicator */}
      <div
        className={`absolute top-4 right-4 z-10 flex h-7 w-7 items-center justify-center rounded-full transition duration-200 ${
          isSelected
            ? 'bg-blue-500 text-white shadow-md'
            : 'bg-surface-subtle text-faint hover:bg-surface-strong'
        } `}
      >
        {isSelected ? <CheckSquare size={16} /> : <Square size={16} />}
      </div>

      <div className="p-5">
        {/* Chain Type and Name */}
        <div className="mb-4 flex items-start space-x-3 pr-8">
          <div
            className={`h-11 w-11 rounded-xl ${typeConfig.bgColor} flex shrink-0 items-center justify-center`}
          >
            <Icon
              name={typeConfig.icon}
              size={18}
              className={typeConfig.color}
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="mb-1 truncate text-base leading-tight font-bold text-ink">
              {chain.name}
            </h3>
            {chain.type === 'group' ? (
              <span
                className={`inline-block rounded-md px-2 py-0.5 text-xs ${typeConfig.bgColor} ${typeConfig.color} font-medium`}
              >
                {typeConfig.name}
              </span>
            ) : (
              <TagChips tags={tags} t={t} />
            )}
          </div>
        </div>

        {/* Chain Stats */}
        <div className="mb-4 grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-ink">
              {chain.currentStreak}
            </div>
            <div className="font-mono text-xs tracking-wide text-muted uppercase">
              {t('deletedChainCard.currentStreak')}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-ink">
              {chain.totalCompletions}
            </div>
            <div className="font-mono text-xs tracking-wide text-muted uppercase">
              {t('deletedChainCard.totalCompletions')}
            </div>
          </div>
        </div>

        {/* Deletion Info */}
        <div className="mb-4 rounded-xl bg-surface-subtle p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">{t('deletedChainCard.deleted')}</span>
            <span className="font-medium text-gray-800 dark:text-slate-200">
              {deletedTimeText}
            </span>
          </div>
          <div className="mt-1 text-xs text-muted">
            {t('deletedChainCard.automaticallyDeletedAfter30Days')}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRestore(chain.id);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500/10 px-3 py-2.5 text-sm font-medium text-emerald-600 transition duration-200 hover:bg-emerald-500 hover:text-white dark:text-emerald-400 dark:hover:text-white"
          >
            <RotateCcw size={14} />
            <span>{t('deletedChainCard.restore')}</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPermanentDelete(chain.id);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-500/10 px-3 py-2.5 text-sm font-medium text-red-600 transition duration-200 hover:bg-red-500 hover:text-white dark:text-red-400 dark:hover:text-white"
          >
            <Trash2 size={14} />
            <span>{t('deletedChainCard.delete')}</span>
          </button>
        </div>

        {/* Description (if exists) */}
        {chain.description && (
          <div className="mt-4 border-t border-line pt-4">
            <p className="line-clamp-2 text-sm wrap-break-word text-muted">
              {chain.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
