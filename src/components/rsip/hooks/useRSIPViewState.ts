import { useCallback, useMemo, useState } from 'react';
import type { RSIPViewProps } from '../../RSIPView.types';
import { useI18n } from '../../../i18n';
import type { RSIPMode, RSIPTreeNode } from '../../../types';
import { buildRSIPTree } from '../../../utils/rsipTree';
import { buildRSIPInsights } from '../../../services/rsip-insights/RSIPInsightsService';
import { canCreateRSIPNodes } from '../../../domain/rsip';
import { getSplitTemplates } from '../rsipViewHelpers';
import { DEFAULT_RSIP_TYPE, rsipTypeEmojiMap } from '../rsipUi';
import type { RSIPViewStateSlice } from './useRSIPViewModel.types';
import type { RSIPFocusRequest } from '../RSIPCanvasContainer';

/** What the create form starts with, and returns to after each add. */
const CREATE_DEFAULTS = {
  useTimer: false,
  timerMinutes: 15,
  type: DEFAULT_RSIP_TYPE,
  emoji: rsipTypeEmojiMap[DEFAULT_RSIP_TYPE],
  isPassive: false,
};

export function useRSIPViewState({
  nodes,
  meta,
  groups = [],
  taskLinks = [],
  chains = [],
  runHistory = [],
  executionRecords = [],
  policyLibrary = [],
}: Pick<
  RSIPViewProps,
  | 'nodes'
  | 'meta'
  | 'groups'
  | 'taskLinks'
  | 'chains'
  | 'runHistory'
  | 'executionRecords'
  | 'policyLibrary'
>): RSIPViewStateSlice {
  const { language, t } = useI18n();
  const tree = useMemo<RSIPTreeNode[]>(() => buildRSIPTree(nodes), [nodes]);

  const [selectedParentId, setSelectedParentId] = useState<string | undefined>(
    undefined,
  );
  const [selectedGroupId, setSelectedGroupId] = useState<string | undefined>(
    undefined,
  );
  const [title, setTitle] = useState('');
  const [rule, setRule] = useState('');
  const [createUseTimer, setCreateUseTimer] = useState<boolean>(
    CREATE_DEFAULTS.useTimer,
  );
  const [createTimerMinutes, setCreateTimerMinutes] = useState<number>(
    CREATE_DEFAULTS.timerMinutes,
  );
  const [createType, setCreateType] = useState<string>(CREATE_DEFAULTS.type);
  const [createEmoji, setCreateEmoji] = useState<string>(CREATE_DEFAULTS.emoji);
  const [createIsPassive, setCreateIsPassive] = useState<boolean>(
    CREATE_DEFAULTS.isPassive,
  );
  const [focusRequest, setFocusRequest] = useState<RSIPFocusRequest | null>(
    null,
  );

  // The parent stays selected so several children can be added in a row;
  // everything else returns to its default so no setting leaks silently.
  const resetCreateDraft = useCallback(() => {
    setTitle('');
    setRule('');
    setSelectedGroupId(undefined);
    setCreateUseTimer(CREATE_DEFAULTS.useTimer);
    setCreateTimerMinutes(CREATE_DEFAULTS.timerMinutes);
    setCreateType(CREATE_DEFAULTS.type);
    setCreateEmoji(CREATE_DEFAULTS.emoji);
    setCreateIsPassive(CREATE_DEFAULTS.isPassive);
  }, []);

  const requestFocus = useCallback((nodeId: string) => {
    setFocusRequest((previous) => ({
      nodeId,
      nonce: (previous?.nonce ?? 0) + 1,
    }));
  }, []);
  const [splitMode, setSplitMode] = useState(false);
  const [splitGoal, setSplitGoal] = useState('');
  const [splitItems, setSplitItems] = useState<
    ReturnType<typeof getSplitTemplates>['sleep']['items']
  >([]);

  const splitTemplates = useMemo(() => getSplitTemplates(language), [language]);
  const splitTemplateKeys = useMemo(
    () => Object.keys(splitTemplates),
    [splitTemplates],
  );

  const currentMode: RSIPMode = meta.allowMultiplePerDay ? 'free' : 'strict';
  const isStrictMode = currentMode === 'strict';
  const hasOpenedToday = useMemo(() => {
    if (!meta.lastTreeOpenedAt) {
      return false;
    }

    return (
      new Date(meta.lastTreeOpenedAt).toDateString() ===
      new Date().toDateString()
    );
  }, [meta.lastTreeOpenedAt]);

  const canAddToday = useMemo(
    () => canCreateRSIPNodes(meta, nodes, 1),
    [meta, nodes],
  );

  const insights = useMemo(
    () =>
      buildRSIPInsights({
        nodes,
        runHistory,
        executionRecords,
        groups,
        taskLinks,
        policyLibrary,
        locale: language,
      }),
    [
      nodes,
      runHistory,
      executionRecords,
      groups,
      taskLinks,
      policyLibrary,
      language,
    ],
  );

  return {
    language,
    t,
    nodes,
    meta,
    groups,
    taskLinks,
    chains,
    tree,
    currentMode,
    isStrictMode,
    hasOpenedToday,
    canAddToday,
    insights,
    selectedParentId,
    setSelectedParentId,
    selectedGroupId,
    setSelectedGroupId,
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
    createEmoji,
    setCreateEmoji,
    createIsPassive,
    setCreateIsPassive,
    splitMode,
    setSplitMode,
    splitGoal,
    setSplitGoal,
    splitItems,
    setSplitItems,
    splitTemplateKeys,
    splitTemplates,
    resetCreateDraft,
    focusRequest,
    requestFocus,
  };
}
