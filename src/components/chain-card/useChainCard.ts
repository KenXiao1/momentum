/**
 * useChainCard hook - 封装 ChainCard 的状态和副作用逻辑
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Chain, ScheduledSession, ChainTreeNode } from '../../types';
import { getChainTypeConfig } from '../../utils/chain-tree';
import { useStorage } from '../../storage/useStorage';
import { isDev } from '../../utils/env';
import { logger } from '../../utils/logger';
import { toError } from '../../utils/errorMessage';
import { useI18n } from '../../i18n';
import { useScheduleCountdown } from '../shared/useScheduleCountdown';

interface UseChainCardOptions {
  chain: Chain | ChainTreeNode;
  scheduledSession?: ScheduledSession;
  onDelete: (chainId: string) => void;
}

export function useChainCard({
  chain,
  scheduledSession,
  onDelete,
}: UseChainCardOptions) {
  const { language, t } = useI18n();
  const storage = useStorage();

  // 状态
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  // Last completion time as fetched for a chain; only that chain may show it.
  const [fetchedCompletion, setFetchedCompletion] = useState<{
    chainId: string;
    time: number | null;
  } | null>(null);

  const tracksLastCompletion = chain.isDurationless || chain.duration === 0;
  const lastCompletionTime =
    tracksLastCompletion && fetchedCompletion?.chainId === chain.id
      ? fetchedCompletion.time
      : null;

  const { timeRemaining } = useScheduleCountdown({
    scheduledSession,
    name: chain.name,
    warningDurationMinutes: chain.auxiliaryDuration,
    t,
    notify: true,
    playSound: true,
  });

  // Memoized values
  const typeConfig = useMemo(
    () => getChainTypeConfig(chain.type, language),
    [chain.type, language],
  );

  const isScheduled = scheduledSession && timeRemaining > 0;

  // 获取上次完成时间（仅对无时长任务）
  useEffect(() => {
    if (!tracksLastCompletion) return;
    let didCancel = false;
    const showCompletionTime = (time: number | null) =>
      setFetchedCompletion((previous) =>
        previous?.chainId === chain.id && previous.time === time
          ? previous
          : { chainId: chain.id, time },
      );

    (async () => {
      try {
        const lastTime = await storage.getLastCompletionTime(chain.id);
        if (!didCancel) showCompletionTime(lastTime);
      } catch (error) {
        if (!didCancel) showCompletionTime(null);
        if (isDev) {
          logger.warn(
            'CHAIN_CARD',
            'Failed to load last completion time',
            { chainId: chain.id },
            toError(error),
          );
        }
      }
    })();

    return () => {
      didCancel = true;
    };
  }, [chain.id, tracksLastCompletion, storage]);

  const handleToggleMenu = useCallback(() => {
    setShowMenu((prev) => !prev);
  }, []);

  const handleShowDeleteConfirm = useCallback(() => {
    setShowDeleteConfirm(true);
    setShowMenu(false);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    onDelete(chain.id);
    setShowDeleteConfirm(false);
  }, [chain.id, onDelete]);

  const handleCancelDelete = useCallback(() => {
    setShowDeleteConfirm(false);
  }, []);

  return {
    // State
    timeRemaining,
    showDeleteConfirm,
    showMenu,
    lastCompletionTime,
    isScheduled,

    // Memoized values
    typeConfig,
    language,
    t,

    // Handlers
    handleToggleMenu,
    handleShowDeleteConfirm,
    handleConfirmDelete,
    handleCancelDelete,
  };
}
