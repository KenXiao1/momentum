import { type Translator } from '../../i18n';
import React, { useId, useMemo, useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import type { RSIPMeta, RSIPNodeGroup, RSIPTreeNode } from '../../types';
import { Switch } from '../Switch';
import { RSIPGroupDialog } from './RSIPGroupDialog';
import type { RSIPGroupDraft } from './hooks/useRSIPViewModel.types';
import {
  DEFAULT_RSIP_TYPE,
  getRsipTypeLabel,
  groupOptionLabel,
  rsipTypeEmojiMap,
} from './rsipUi';

interface RSIPFormProps {
  tree: RSIPTreeNode[];
  meta: RSIPMeta;
  canAddToday: boolean;
  selectedParentId: string | undefined;
  setSelectedParentId: (id: string | undefined) => void;
  title: string;
  setTitle: (title: string) => void;
  rule: string;
  setRule: (rule: string) => void;
  createUseTimer: boolean;
  setCreateUseTimer: (enabled: boolean) => void;
  createTimerMinutes: number;
  setCreateTimerMinutes: (minutes: number) => void;
  createType: string;
  setCreateType: (type: string) => void;
  setCreateEmoji: (emoji: string) => void;
  groups?: RSIPNodeGroup[];
  selectedGroupId?: string;
  setSelectedGroupId?: (groupId: string | undefined) => void;
  createIsPassive?: boolean;
  setCreateIsPassive?: (isPassive: boolean) => void;
  onCreateGroup?: (draft: RSIPGroupDraft) => Promise<void>;
  onAdd: () => void;
  language: string;
  t: Translator;
}

const fieldClass =
  'w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 font-chinese text-gray-900 placeholder-gray-400 transition duration-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden disabled:opacity-60 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:placeholder-slate-400';
const labelClass =
  'mb-2 block font-chinese text-sm font-medium text-gray-700 dark:text-slate-300';
const hintClass =
  'mt-1.5 font-chinese text-xs leading-relaxed text-gray-500 dark:text-slate-400';

export const RSIPForm: React.FC<RSIPFormProps> = ({
  tree,
  meta,
  canAddToday,
  selectedParentId,
  setSelectedParentId,
  title,
  setTitle,
  rule,
  setRule,
  createUseTimer,
  setCreateUseTimer,
  createTimerMinutes,
  setCreateTimerMinutes,
  createType,
  setCreateType,
  setCreateEmoji,
  groups = [],
  selectedGroupId,
  setSelectedGroupId,
  createIsPassive = false,
  setCreateIsPassive,
  onCreateGroup,
  onAdd,
  language,
  t,
}) => {
  const ids = {
    parent: useId(),
    title: useId(),
    rule: useId(),
    more: useId(),
    minutes: useId(),
    type: useId(),
    group: useId(),
  };
  const [showMore, setShowMore] = useState(false);
  const [creatingGroup, setCreatingGroup] = useState(false);

  const parentOptions = useMemo(() => {
    const res: RSIPTreeNode[] = [];
    const walk = (n: RSIPTreeNode) => {
      res.push(n);
      n.children.forEach(walk);
    };
    tree.forEach(walk);
    return res;
  }, [tree]);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId);
  // Settings that differ from the defaults stay visible while folded away.
  const changedSettings = [
    createUseTimer &&
      t('rsip.rsipForm.summaryTimer', { minutes: createTimerMinutes }),
    createType !== DEFAULT_RSIP_TYPE && getRsipTypeLabel(language, createType),
    selectedGroup && groupOptionLabel(selectedGroup, t),
    createIsPassive && t('rsip.rsipForm.passivePolicy'),
  ].filter((item): item is string => Boolean(item));

  const isAddDisabled = !canAddToday || !title.trim() || !rule.trim();

  return (
    <div className="bento-card mb-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label htmlFor={ids.parent} className={labelClass}>
            {t('rsip.rsipForm.parentOptionalEmptyNewBranch')}
          </label>
          <select
            id={ids.parent}
            value={selectedParentId || ''}
            onChange={(e) => setSelectedParentId(e.target.value || undefined)}
            className={fieldClass}
          >
            <option value="">{t('rsip.rsipForm.noParentCreateNewRoot')}</option>
            {parentOptions.map((n) => (
              <option key={n.id} value={n.id}>
                {'—'.repeat(n.depth)}
                {n.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.title} className={labelClass}>
            {t('rsip.rsipForm.policyTitle')}
          </label>
          <input
            id={ids.title}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t(
              'rsip.rsipForm.eGStartShoweringWithin15MinutesOfGettingHome',
            )}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={ids.rule} className={labelClass}>
            {t('rsip.rsipForm.rule')}
          </label>
          <input
            id={ids.rule}
            value={rule}
            onChange={(e) => setRule(e.target.value)}
            placeholder={t(
              'rsip.rsipForm.eGStartA15MinuteTimerWhenHomeEnterThe',
            )}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowMore((current) => !current)}
          aria-expanded={showMore}
          aria-controls={ids.more}
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg font-chinese text-sm text-gray-700 hover:text-gray-900 dark:text-slate-300 dark:hover:text-slate-100"
        >
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`transition-transform ${showMore ? 'rotate-180' : ''}`}
          />
          {t('rsip.rsipForm.moreSettings')}
        </button>
        {!showMore && changedSettings.length > 0 && (
          <span className="ml-2 font-chinese text-xs text-gray-500 dark:text-slate-400">
            {changedSettings.join(' · ')}
          </span>
        )}
      </div>

      {showMore && (
        <div
          id={ids.more}
          className="mt-3 grid grid-cols-1 gap-4 rounded-2xl border border-gray-200 p-4 md:grid-cols-2 dark:border-slate-700"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-chinese text-sm text-gray-700 dark:text-slate-300">
                {t('rsip.rsipForm.enableTimer')}
              </span>
              <Switch
                checked={createUseTimer}
                onCheckedChange={setCreateUseTimer}
                aria-label={t('rsip.rsipForm.enableTimer')}
              />
            </div>
            {createUseTimer && (
              <div className="mt-3">
                <label htmlFor={ids.minutes} className={labelClass}>
                  {t('rsip.rsipForm.timerMinutes')}
                </label>
                <input
                  id={ids.minutes}
                  type="number"
                  min={1}
                  max={180}
                  value={createTimerMinutes}
                  onChange={(e) =>
                    setCreateTimerMinutes(
                      Math.max(1, Math.min(180, Number(e.target.value) || 1)),
                    )
                  }
                  className={`${fieldClass} w-32`}
                />
              </div>
            )}
            <p className={hintClass}>{t('rsip.rsipForm.timerHint')}</p>
          </div>

          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-chinese text-sm text-gray-700 dark:text-slate-300">
                {t('rsip.rsipForm.passivePolicy')}
              </span>
              <Switch
                checked={createIsPassive}
                onCheckedChange={(next) => setCreateIsPassive?.(next)}
                aria-label={t('rsip.rsipForm.passivePolicy')}
              />
            </div>
            <p className={hintClass}>{t('rsip.rsipForm.passiveHint')}</p>
          </div>

          <div>
            <label htmlFor={ids.type} className={labelClass}>
              {t('rsip.rsipForm.nodeType')}
            </label>
            <select
              id={ids.type}
              value={createType}
              onChange={(e) => {
                const nextType = e.target.value;
                setCreateType(nextType);
                setCreateEmoji(
                  rsipTypeEmojiMap[nextType] ??
                    rsipTypeEmojiMap[DEFAULT_RSIP_TYPE],
                );
              }}
              className={fieldClass}
            >
              {Object.entries(rsipTypeEmojiMap).map(([type, emoji]) => (
                <option key={type} value={type}>
                  {emoji} {getRsipTypeLabel(language, type)}
                </option>
              ))}
            </select>
            <p className={hintClass}>{t('rsip.rsipForm.typeHint')}</p>
          </div>

          <div>
            <label htmlFor={ids.group} className={labelClass}>
              {t('rsip.rsipForm.policyGroup')}
            </label>
            <div className="flex items-center gap-2">
              <select
                id={ids.group}
                value={selectedGroupId || ''}
                onChange={(e) =>
                  setSelectedGroupId?.(e.target.value || undefined)
                }
                className={fieldClass}
              >
                <option value="">{t('rsip.rsipForm.noGroup')}</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {groupOptionLabel(group, t)}
                  </option>
                ))}
              </select>
              {onCreateGroup && (
                <button
                  type="button"
                  onClick={() => setCreatingGroup(true)}
                  className="focus-ring shrink-0 rounded-xl border border-gray-200 px-3 py-3 text-sm whitespace-nowrap text-gray-700 transition hover:bg-gray-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {t('rsip.rsipForm.newGroup')}
                </button>
              )}
            </div>
            <p className={hintClass}>{t('rsip.rsipForm.groupHint')}</p>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="font-chinese text-sm text-gray-600 dark:text-slate-400">
          {meta.allowMultiplePerDay
            ? t('rsip.rsipForm.multiplePerDayIsEnabledYouCanAddMore')
            : t('rsip.rsipForm.addAtMostOnePolicyPerDay')}{' '}
          {!meta.allowMultiplePerDay &&
            (canAddToday
              ? t('rsip.rsipForm.youCanAddToday')
              : t('rsip.rsipForm.alreadyAddedTodayTryAgainTomorrow'))}
        </div>
        <button
          type="button"
          onClick={onAdd}
          disabled={isAddDisabled}
          className={`flex items-center space-x-2 rounded-2xl px-6 py-3 font-medium whitespace-nowrap shadow-lg transition duration-300 ${isAddDisabled ? 'bg-gray-200 text-gray-400 dark:bg-slate-700 dark:text-slate-500' : 'gradient-primary text-white hover:scale-105 hover:shadow-xl'}`}
        >
          <Plus size={18} aria-hidden="true" />
          <span className="font-chinese">{t('rsip.rsipForm.addPolicy')}</span>
        </button>
      </div>

      {creatingGroup && onCreateGroup && (
        <RSIPGroupDialog
          onCreate={onCreateGroup}
          onClose={() => setCreatingGroup(false)}
        />
      )}
    </div>
  );
};
