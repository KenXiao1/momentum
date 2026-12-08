/**
 * @module useChainsDomain
 * @description 任务链 CRUD 操作的领域 Hook
 *
 * 职责：
 * - 创建、编辑、保存任务链（Chain）
 * - 处理 UnitChain 和 GroupChain 的类型转换
 * - 支持复制链条功能
 *
 * @see docs/guides/ARCHITECTURE.md - 架构总览
 * @see src/types/index.ts - Chain, UnitChain, GroupChain 类型定义
 */
import type { Dispatch, SetStateAction } from 'react';
import type {
  AppState,
  Chain,
  ChainDraft,
  GroupChain,
  UnitChain,
} from '../../types';
import { changedChains } from '../../domain/chainChanges';
import type { MomentumStorage } from '../../storage/MomentumStorage';
import { logger } from '../../utils/logger';
import { toast } from '../../utils/toast';
import { useI18n } from '../../i18n';
import { resolveAppStateReader } from './appStateAccess';
import {
  getSafeErrorDetailFromUnknown,
  toError,
} from '../../utils/errorMessage';

function normalizeOptionalParentId(parentId: unknown): string | undefined {
  return typeof parentId === 'string' ? parentId : undefined;
}

function updateChainFromDraft(
  existing: Chain,
  chainData: ChainDraft,
  parentId: string | undefined,
): Chain {
  if (chainData.type === 'group') {
    const updated: GroupChain = {
      ...existing,
      ...chainData,
      parentId,
      type: 'group',
    };
    return updated;
  }

  if (existing.type === 'group') {
    const {
      timeLimitHours,
      groupStartedAt,
      groupExpiresAt,
      isTaskGroup,
      groupRepeatCount,
      ...rest
    } = existing;
    const updated: UnitChain = { ...rest, ...chainData, parentId };
    return updated;
  }

  const updated: UnitChain = { ...existing, ...chainData, parentId };
  return updated;
}

function createNewChain(params: {
  chainData: ChainDraft;
  id: string;
  createdAt: Date;
  parentId: string | undefined;
}): Chain {
  const base = {
    id: params.id,
    parentId: params.parentId,
    currentStreak: 0,
    auxiliaryStreak: 0,
    totalCompletions: 0,
    totalFailures: 0,
    auxiliaryFailures: 0,
    createdAt: params.createdAt,
  };

  if (params.chainData.type === 'group') {
    const newChain: GroupChain = {
      ...base,
      ...params.chainData,
      type: 'group',
    };
    return newChain;
  }

  const newChain: UnitChain = { ...base, ...params.chainData };
  return newChain;
}

/** Saves the chains an action changed; see `useSafeSaveChains`. */
export type SafelySaveChains = (changed: Chain[]) => Promise<void>;

interface UseChainsDomainParams {
  state?: AppState;
  getState?: () => AppState;
  setState: Dispatch<SetStateAction<AppState>>;
  editingChainId: string | null;
  storage: MomentumStorage;
  safelySaveChains: SafelySaveChains;
  onNavigateToEditor?: (parentId: string | null) => void;
  onNavigateToTaskGroupEditor?: () => void;
  onEditChain?: (chain: Chain, isTaskGroup: boolean) => void;
  onNavigateToDashboard?: () => void;
}

export function useChainsDomain({
  state,
  getState,
  setState,
  editingChainId,
  storage,
  safelySaveChains,
  onNavigateToEditor = () => undefined,
  onNavigateToTaskGroupEditor = () => undefined,
  onEditChain = () => undefined,
  onNavigateToDashboard = () => undefined,
}: UseChainsDomainParams) {
  const readState = resolveAppStateReader({ state, getState });
  const { language, t } = useI18n();
  const handleCreateChain = (parentId?: unknown) => {
    // React event handlers pass the event object as the first argument.
    // If we treat it as a parentId, it can leak `Window` into persisted data and break JSON serialization.
    const normalizedParentId = typeof parentId === 'string' ? parentId : null;

    onNavigateToEditor(normalizedParentId);
  };

  const handleCreateTaskGroup = () => {
    onNavigateToTaskGroupEditor();
  };

  const handleEditChain = (chainId: string) => {
    const chain = readState().chains.find((c) => c.id === chainId);
    if (chain) {
      const isTaskGroup = chain.type === 'group' || Boolean(chain.isTaskGroup);
      onEditChain(chain, isTaskGroup);
    }
  };

  /** Saves the chain and returns its id, or `null` after a reported failure. */
  const handleSaveChain = async (
    chainData: ChainDraft,
    isCopy: boolean = false,
  ): Promise<string | null> => {
    logger.debug('CHAINS', 'Starting to save chain data', {
      chainId: editingChainId,
      chainName: chainData.name,
      chainType: chainData.type,
      isCopy,
      chainCount: readState().chains.length,
    });

    try {
      const previousChains = readState().chains;
      let updatedActiveChains: Chain[];
      let savedId: string;
      const normalizedParentId = normalizeOptionalParentId(chainData.parentId);

      if (editingChainId && !isCopy) {
        logger.debug('CHAINS', 'Editing existing chain', {
          chainId: editingChainId,
        });

        savedId = editingChainId;
        updatedActiveChains = previousChains.map((chain) =>
          chain.id === editingChainId
            ? updateChainFromDraft(chain, chainData, normalizedParentId)
            : chain,
        );

        logger.debug('CHAINS', 'Edited chain; updated active chains', {
          count: updatedActiveChains.length,
        });
        const editedChain = updatedActiveChains.find(
          (chain) => chain.id === editingChainId,
        );
        logger.debug('CHAINS', 'Edited chain snapshot', {
          chainId: editedChain?.id,
          name: editedChain?.name,
          type: editedChain?.type,
        });
      } else {
        const id = crypto.randomUUID();
        savedId = id;
        const createdAt = new Date();
        const newChain = createNewChain({
          chainData,
          id,
          createdAt,
          parentId: normalizedParentId,
        });

        logger.debug('CHAINS', isCopy ? 'Copy chain' : 'Create chain', {
          newChainId: newChain.id,
          type: newChain.type === 'group' ? 'group' : 'unit',
        });

        updatedActiveChains = [...previousChains, newChain];
        logger.debug('CHAINS', 'Added chain; updated active chains', {
          count: updatedActiveChains.length,
        });
      }

      logger.debug('CHAINS', 'Saving chains');
      await safelySaveChains(
        changedChains(previousChains, updatedActiveChains),
      );
      logger.debug('CHAINS', 'Save succeeded; updating UI state');

      setState((prev) => ({
        ...prev,
        chains: updatedActiveChains,
      }));
      onNavigateToDashboard();
      return savedId;
    } catch (error) {
      logger.error('CHAINS', 'Failed to save chain', undefined, toError(error));

      const safeDetail = getSafeErrorDetailFromUnknown(error, language);
      toast.error(
        safeDetail
          ? t('useChainsDomain.saveFailedSafeDetail', {
              safeDetail: safeDetail,
            })
          : t('useChainsDomain.saveFailedCheckTheConsoleForDetailsThenTry'),
      );

      try {
        const currentChains = await storage.getActiveChains();
        setState((prev) => ({
          ...prev,
          chains: currentChains,
        }));
      } catch (reloadError) {
        logger.error(
          'CHAINS',
          '重新加载数据也失败了',
          undefined,
          toError(reloadError),
        );
      }
      return null;
    }
  };

  return {
    handleCreateChain,
    handleCreateTaskGroup,
    handleEditChain,
    handleSaveChain,
  };
}
