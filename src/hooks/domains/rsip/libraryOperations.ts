import type { RSIPLibraryEntry, RSIPNode } from '../../../types';
import { computeInternalizationProgress } from './helpers';
import type { ReadState, SaveFns } from './types';

interface CreateLibraryOperationsParams {
  readState: ReadState;
  saveFns: Pick<SaveFns, 'saveNodes' | 'saveMeta' | 'upsertLibraryEntry'>;
}

/** Where the node sits now, kept so a restore can offer to put it back. */
function originalParentOf(
  node: RSIPNode,
  treeNodes: readonly RSIPNode[],
): Pick<RSIPLibraryEntry, 'originalParentId' | 'originalParentTitle'> {
  if (!node.parentId) {
    return { originalParentId: undefined, originalParentTitle: undefined };
  }
  const parent = treeNodes.find((candidate) => candidate.id === node.parentId);
  return {
    originalParentId: node.parentId,
    originalParentTitle: parent?.title,
  };
}

async function ignoreLoggedPostCommitFailure(
  operation: Promise<unknown>,
): Promise<void> {
  try {
    await operation;
  } catch {
    return;
  }
}

export function createLibraryOperations({
  readState,
  saveFns,
}: CreateLibraryOperationsParams) {
  /**
   * `treeNodes` is the tree before the node is removed; it supplies the
   * parent's title. It defaults to the nodes in state.
   */
  const archiveToLibrary = async (
    node: RSIPNode,
    existingLibrary?: RSIPLibraryEntry[],
    treeNodes?: readonly RSIPNode[],
  ): Promise<RSIPLibraryEntry[]> => {
    const state = readState();
    const library = existingLibrary ?? state?.rsipPolicyLibrary ?? [];
    const originalParent = originalParentOf(
      node,
      treeNodes ?? state?.rsipNodes ?? [],
    );
    const now = new Date();
    const cumulativeDelta = Math.max(
      0,
      node.cumulativeExecutionDays ?? node.totalExecutions ?? 0,
    );

    const existingIndex = library.findIndex((entry) => entry.id === node.id);
    if (existingIndex >= 0) {
      const current = library[existingIndex];
      const cumulativeExecutionDays =
        current.cumulativeExecutionDays + cumulativeDelta;
      const updated: RSIPLibraryEntry = {
        ...current,
        title: node.title,
        rule: node.rule,
        type: node.type ?? current.type,
        emoji: node.emoji ?? current.emoji,
        useTimer: node.useTimer ?? current.useTimer,
        timerMinutes: node.timerMinutes ?? current.timerMinutes,
        isPassive: node.isPassive ?? current.isPassive,
        // The latest position wins, including "no parent".
        ...originalParent,
        cumulativeExecutionDays,
        internalizationProgress: computeInternalizationProgress(
          cumulativeExecutionDays,
        ),
        lastActiveAt: now,
        timesUsed: current.timesUsed + 1,
      };

      const next = [...library];
      next.splice(existingIndex, 1, updated);
      await saveFns.upsertLibraryEntry(updated, next);
      return next;
    }

    const cumulativeExecutionDays = cumulativeDelta;
    const created: RSIPLibraryEntry = {
      id: node.id,
      title: node.title,
      rule: node.rule,
      type: node.type,
      emoji: node.emoji,
      useTimer: node.useTimer,
      timerMinutes: node.timerMinutes,
      isPassive: node.isPassive,
      ...originalParent,
      cumulativeExecutionDays,
      internalizationProgress: computeInternalizationProgress(
        cumulativeExecutionDays,
      ),
      lastActiveAt: now,
      timesUsed: 1,
    };
    const next = [...library, created];
    await saveFns.upsertLibraryEntry(created, next);
    return next;
  };

  const restoreFromLibrary = async (
    entryId: string,
    parentId?: string,
  ): Promise<RSIPNode | null> => {
    const state = readState();
    if (!state) {
      return null;
    }

    const entry = state.rsipPolicyLibrary.find((item) => item.id === entryId);
    if (!entry) {
      return null;
    }

    const now = new Date();
    const node: RSIPNode = {
      id: crypto.randomUUID(),
      parentId,
      title: entry.title,
      rule: entry.rule,
      sortOrder: Math.floor(now.getTime() / 1000),
      createdAt: now,
      useTimer: entry.useTimer,
      timerMinutes: entry.timerMinutes,
      type: entry.type,
      emoji: entry.emoji,
      isPassive: entry.isPassive,
      cumulativeExecutionDays: entry.cumulativeExecutionDays,
      stabilityPhase: 'E0',
      consecutiveExecutions: 0,
      consecutiveViolations: 0,
      totalExecutions: 0,
      totalViolations: 0,
    };

    await saveFns.saveNodes([...state.rsipNodes, node]);
    await ignoreLoggedPostCommitFailure(
      saveFns.saveMeta({
        ...(readState()?.rsipMeta ?? state.rsipMeta),
        lastAddedAt: now,
      }),
    );

    const updatedEntry: RSIPLibraryEntry = {
      ...entry,
      lastActiveAt: now,
      timesUsed: entry.timesUsed + 1,
    };
    const updatedLibrary = state.rsipPolicyLibrary.map((item) =>
      item.id === entryId ? updatedEntry : item,
    );
    await ignoreLoggedPostCommitFailure(
      saveFns.upsertLibraryEntry(updatedEntry, updatedLibrary),
    );

    return node;
  };

  return {
    archiveToLibrary,
    restoreFromLibrary,
  };
}
