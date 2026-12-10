import { useCallback, useRef } from 'react';
import type { RSIPNode, RSIPNodeGroup } from '../../../types';
import type { RSIPViewProps } from '../../RSIPView.types';
import { toast } from '../../../utils/toast';
import type {
  RSIPGroupDraft,
  RSIPViewActionSlice,
  RSIPViewStateSlice,
} from './useRSIPViewModel.types';

interface UseRSIPViewCreationActionsParams {
  state: RSIPViewStateSlice;
  props: Pick<
    RSIPViewProps,
    'onSaveMeta' | 'onCreateNodes' | 'onSaveGroups' | 'onCreateGroup'
  >;
}

export function useRSIPViewCreationActions({
  state,
  props,
}: UseRSIPViewCreationActionsParams): Pick<
  RSIPViewActionSlice,
  | 'handleModeChange'
  | 'handleRecordTreeOpened'
  | 'handleCreateGroup'
  | 'handleAddSingle'
  | 'handleApplySplitTemplate'
  | 'handleAddSplitRow'
  | 'handleSubmitSplit'
> {
  const {
    meta,
    groups,
    canAddToday,
    splitTemplates,
    selectedParentId,
    selectedGroupId,
    title,
    rule,
    createUseTimer,
    createTimerMinutes,
    createType,
    createEmoji,
    createIsPassive,
    splitGoal,
    splitItems,
    setSelectedGroupId,
    setSplitGoal,
    setSplitItems,
    resetCreateDraft,
    requestFocus,
    t,
  } = state;
  const { onSaveMeta, onCreateNodes, onSaveGroups, onCreateGroup } = props;
  const nodeCreationInFlightRef = useRef(false);
  const groupCreationInFlightRef = useRef(false);
  const pendingCreationRef = useRef<{ key: string; nodes: RSIPNode[] } | null>(
    null,
  );
  const submitDraft = useCallback(
    async (drafts: Omit<RSIPNode, 'id' | 'createdAt' | 'sortOrder'>[]) => {
      const key = JSON.stringify(drafts);
      if (pendingCreationRef.current?.key !== key) {
        const createdAt = new Date();
        pendingCreationRef.current = {
          key,
          nodes: drafts.map((draft, index) => ({
            ...draft,
            id: crypto.randomUUID(),
            createdAt,
            sortOrder: Math.floor(createdAt.getTime() / 1000) + index,
          })),
        };
      }
      const created = pendingCreationRef.current.nodes;
      await onCreateNodes(created);
      pendingCreationRef.current = null;
      return created;
    },
    [onCreateNodes],
  );

  const handleModeChange = useCallback(
    async (mode: 'free' | 'strict') => {
      return onSaveMeta((current) => ({
        ...current,
        allowMultiplePerDay: mode === 'free',
      }));
    },
    [onSaveMeta],
  );

  const handleRecordTreeOpened = useCallback(async () => {
    const now = new Date();
    const today = now.toDateString();
    return onSaveMeta((current) => {
      const lastOpened = current.lastTreeOpenedAt
        ? new Date(current.lastTreeOpenedAt).toDateString()
        : null;

      let treeOpenStreak = current.treeOpenStreak ?? 0;
      if (lastOpened !== today) {
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        treeOpenStreak =
          lastOpened === yesterday.toDateString() ? treeOpenStreak + 1 : 1;
      }

      return { ...current, lastTreeOpenedAt: now, treeOpenStreak };
    });
  }, [onSaveMeta]);

  const handleCreateGroup = useCallback(
    async (input: RSIPGroupDraft) => {
      if (groupCreationInFlightRef.current) {
        return;
      }
      const groupTitle = input.title.trim();
      if (!groupTitle) {
        return;
      }
      const faultTolerance = Number.isFinite(input.faultTolerance)
        ? Math.max(0, Math.floor(input.faultTolerance))
        : 1;
      const emoji = input.emoji?.trim() || undefined;

      if (onCreateGroup) {
        groupCreationInFlightRef.current = true;
        try {
          const group = await onCreateGroup(groupTitle, faultTolerance, emoji);
          setSelectedGroupId(group.id);
        } finally {
          groupCreationInFlightRef.current = false;
        }
        return;
      }

      if (!onSaveGroups) {
        return;
      }

      const nextGroup: RSIPNodeGroup = {
        id: crypto.randomUUID(),
        title: groupTitle,
        faultTolerance,
        emoji,
        createdAt: new Date(),
      };
      groupCreationInFlightRef.current = true;
      try {
        await onSaveGroups([...groups, nextGroup]);
        setSelectedGroupId(nextGroup.id);
      } finally {
        groupCreationInFlightRef.current = false;
      }
    },
    [groups, onCreateGroup, onSaveGroups, setSelectedGroupId],
  );

  const handleAddSingle = useCallback(async () => {
    if (
      !canAddToday ||
      !title.trim() ||
      !rule.trim() ||
      nodeCreationInFlightRef.current
    ) {
      return;
    }

    const newNode = {
      parentId: selectedParentId || undefined,
      groupId: selectedGroupId || undefined,
      title: title.trim(),
      rule: rule.trim(),
      useTimer: createUseTimer,
      timerMinutes: createUseTimer ? createTimerMinutes : undefined,
      type: createType,
      emoji: createEmoji,
      isPassive: createIsPassive,
    };
    nodeCreationInFlightRef.current = true;
    try {
      const [created] = await submitDraft([newNode]);
      resetCreateDraft();
      requestFocus(created.id);
      toast.success(
        t('rsip.useRsipviewCreationActions.addedOne', { title: created.title }),
      );
    } finally {
      nodeCreationInFlightRef.current = false;
    }
  }, [
    canAddToday,
    createEmoji,
    createIsPassive,
    createTimerMinutes,
    createType,
    createUseTimer,
    submitDraft,
    rule,
    selectedGroupId,
    selectedParentId,
    resetCreateDraft,
    requestFocus,
    t,
    title,
  ]);

  const handleApplySplitTemplate = useCallback(
    (templateKey: string) => {
      const template = splitTemplates[templateKey];
      if (!template) {
        return;
      }

      setSplitGoal(template.goal);
      setSplitItems(
        template.items.map((item) => ({
          ...item,
          id: crypto.randomUUID(),
        })),
      );
    },
    [setSplitGoal, setSplitItems, splitTemplates],
  );

  const handleAddSplitRow = useCallback(() => {
    setSplitItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: '', rule: '', isPassive: false },
    ]);
  }, [setSplitItems]);

  const handleSubmitSplit = useCallback(async () => {
    if (!canAddToday || nodeCreationInFlightRef.current) {
      return;
    }

    const validItems = splitItems.filter(
      (item) => item.title.trim().length > 0 && item.rule.trim().length > 0,
    );
    if (validItems.length === 0) {
      return;
    }
    if (!meta.allowMultiplePerDay && validItems.length > 1) {
      toast.error(
        t(
          'rsip.useRsipviewCreationActions.strictModeAllowsOneNewPolicyPerDayKeep',
        ),
      );
      return;
    }

    const newNodes = validItems.map((item) => ({
      parentId: selectedParentId || undefined,
      groupId: selectedGroupId || undefined,
      title: item.title.trim(),
      rule: item.rule.trim(),
      type: createType,
      emoji: createEmoji,
      isPassive: item.isPassive,
      splitFromGoal: splitGoal.trim() || undefined,
    }));

    nodeCreationInFlightRef.current = true;
    try {
      const created = await submitDraft(newNodes);
      setSplitItems([]);
      setSplitGoal('');
      requestFocus(created[0].id);
      toast.success(
        created.length === 1
          ? t('rsip.useRsipviewCreationActions.addedOne', {
              title: created[0].title,
            })
          : t('rsip.useRsipviewCreationActions.addedMany', {
              count: created.length,
            }),
      );
    } finally {
      nodeCreationInFlightRef.current = false;
    }
  }, [
    canAddToday,
    meta.allowMultiplePerDay,
    t,
    createEmoji,
    createType,
    submitDraft,
    requestFocus,
    selectedGroupId,
    selectedParentId,
    setSplitGoal,
    setSplitItems,
    splitGoal,
    splitItems,
  ]);

  return {
    handleModeChange,
    handleRecordTreeOpened,
    handleCreateGroup,
    handleAddSingle,
    handleApplySplitTemplate,
    handleAddSplitRow,
    handleSubmitSplit,
  };
}
