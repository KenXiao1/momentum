import { translate } from '../../../i18n/translate';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { RSIPNode, RSIPTaskLink } from '../../../types';
import { logger } from '../../../utils/logger';
import { toast } from '../../../utils/toast';
import { getPhaseLabel, RSIP_PHASE_ICON } from '../rsipUi';
import type { RSIPViewProps } from '../../RSIPView.types';
import { calculateConstraintPower as calculateConstraintPowerRule } from '../../../domain/rsip';
import {
  assessViolationGroup,
  getViolationDescendants,
} from '../../../hooks/domains/rsip/viewInteractionRules';
import type {
  RSIPLinkedTaskPrompt,
  RSIPViewActionSlice,
  RSIPViewStateSlice,
  UseRSIPViewInteractionActionsParams,
} from './useRSIPViewModel.types';

async function executeLinkedTaskEffect(params: {
  link: RSIPTaskLink;
  onStartChain?: RSIPViewProps['onStartChain'];
  onScheduleChain?: RSIPViewProps['onScheduleChain'];
}) {
  if (params.link.effect === 'prompt_start_chain' && params.onStartChain) {
    await params.onStartChain(params.link.chainId);
    return;
  }

  if (
    params.link.effect === 'prompt_schedule_chain' &&
    params.onScheduleChain
  ) {
    params.onScheduleChain(params.link.chainId);
  }
}

async function runLinkedTaskActions(params: {
  linkedActions: RSIPTaskLink[];
  chains: RSIPViewStateSlice['chains'];
  confirmLinkedTask: (prompt: RSIPLinkedTaskPrompt) => Promise<boolean>;
  onStartChain?: RSIPViewProps['onStartChain'];
  onScheduleChain?: RSIPViewProps['onScheduleChain'];
}) {
  for (const link of params.linkedActions) {
    const targetChain = params.chains.find(
      (chain) => chain.id === link.chainId,
    );
    if (!targetChain) {
      logger.warn('RSIP', 'RSIP->task link skipped: missing target chain', {
        linkId: link.id,
        chainId: link.chainId,
      });
      continue;
    }

    if (
      link.automation !== 'auto' &&
      !(await params.confirmLinkedTask({
        chainName: targetChain.name,
        effect: link.effect,
      }))
    ) {
      continue;
    }

    await executeLinkedTaskEffect({
      link,
      onStartChain: params.onStartChain,
      onScheduleChain: params.onScheduleChain,
    });
  }
}

/** Confirms a recorded execution, and says so when it moved up a stage. */
function announceExecution(
  before: RSIPNode | undefined,
  after: RSIPNode | undefined,
  t: RSIPViewStateSlice['t'],
) {
  if (!before || !after || after.lastExecutedAt === before.lastExecutedAt) {
    return;
  }
  const phase = after.stabilityPhase ?? 'E0';
  if (phase !== (before.stabilityPhase ?? 'E0')) {
    toast.success(
      t('rsip.interaction.promoted', {
        title: after.title,
        icon: RSIP_PHASE_ICON[phase],
        phase: getPhaseLabel(t, phase),
      }),
    );
    return;
  }
  toast.success(t('rsip.interaction.kept', { title: after.title }));
}

export function useRSIPViewInteractionActions({
  state,
  props,
}: UseRSIPViewInteractionActionsParams): Pick<
  RSIPViewActionSlice,
  | 'handleMarkExecuted'
  | 'handleTaskLinkUpsert'
  | 'handleRestoreFromLibrary'
  | 'calculateConstraintPower'
  | 'openViolationDialog'
  | 'violationDialogNode'
  | 'violationDescendants'
  | 'violationGroupMessage'
  | 'handleConfirmViolation'
  | 'closeViolationDialog'
  | 'onSaveNodes'
  | 'onReinforceNode'
  | 'linkedTaskPrompt'
  | 'answerLinkedTask'
> {
  const { language, nodes, groups, chains, t } = state;
  const {
    policyLibrary,
    onSaveNodes,
    onMarkExecuted,
    onMarkViolated,
    onReinforceNode,
    onRestoreFromLibrary,
    onUpsertTaskLinks,
    onGetTaskActions,
    onStartChain,
    onScheduleChain,
  } = props;

  const [violationDialogNode, setViolationDialogNode] =
    useState<RSIPNode | null>(null);
  const [violationGroupMessage, setViolationGroupMessage] = useState<string>();
  const [linkedTaskPrompt, setLinkedTaskPrompt] =
    useState<RSIPLinkedTaskPrompt | null>(null);
  const linkedTaskAnswerRef = useRef<((accepted: boolean) => void) | null>(
    null,
  );
  const executionPendingIdsRef = useRef(new Set<string>());
  const executionQueueRef = useRef<Promise<void>>(Promise.resolve());
  const latestNodesRef = useRef(nodes);
  const violationSaveInFlightRef = useRef(false);
  const violationAttemptIdRef = useRef(0);

  useEffect(() => {
    latestNodesRef.current = nodes;
  }, [nodes]);

  // Asks in the page rather than with window.confirm; the execution queue
  // waits for the answer, as it did for the native prompt.
  const confirmLinkedTask = useCallback(
    (prompt: RSIPLinkedTaskPrompt) =>
      new Promise<boolean>((resolve) => {
        linkedTaskAnswerRef.current?.(false);
        linkedTaskAnswerRef.current = resolve;
        setLinkedTaskPrompt(prompt);
      }),
    [],
  );
  const answerLinkedTask = useCallback((accepted: boolean) => {
    const answer = linkedTaskAnswerRef.current;
    linkedTaskAnswerRef.current = null;
    setLinkedTaskPrompt(null);
    answer?.(accepted);
  }, []);
  useEffect(() => () => linkedTaskAnswerRef.current?.(false), []);

  const handleMarkExecuted = useCallback(
    (nodeId: string, reinforce = false) => {
      if (executionPendingIdsRef.current.has(nodeId)) {
        return Promise.resolve(latestNodesRef.current);
      }
      executionPendingIdsRef.current.add(nodeId);

      const execution = executionQueueRef.current
        .catch(() => undefined)
        .then(async () => {
          const currentNodes = latestNodesRef.current;
          const updatedNodes = await onMarkExecuted(
            nodeId,
            currentNodes,
            undefined,
            { reinforce },
          );
          latestNodesRef.current = updatedNodes;
          announceExecution(
            currentNodes.find((node) => node.id === nodeId),
            updatedNodes.find((node) => node.id === nodeId),
            t,
          );
          const linkedActions = onGetTaskActions(nodeId);
          await runLinkedTaskActions({
            linkedActions,
            chains,
            confirmLinkedTask,
            onStartChain,
            onScheduleChain,
          });

          return updatedNodes;
        })
        .finally(() => {
          executionPendingIdsRef.current.delete(nodeId);
        });
      executionQueueRef.current = execution.then(
        () => undefined,
        () => undefined,
      );
      return execution;
    },
    [
      chains,
      confirmLinkedTask,
      onGetTaskActions,
      onMarkExecuted,
      onScheduleChain,
      onStartChain,
      t,
    ],
  );

  const openViolationDialog = useCallback(
    (node: RSIPNode) => {
      violationAttemptIdRef.current += 1;
      setViolationDialogNode(node);
      const assessment = assessViolationGroup(node, groups, nodes);
      if (assessment.status === 'none') {
        setViolationGroupMessage(undefined);
        return;
      }
      if (assessment.status === 'tolerated') {
        setViolationGroupMessage(
          translate(
            language.startsWith('zh') ? 'zh' : 'en',
            'rsip.interaction.toleranceRemaining',
            { groupTitle: assessment.groupTitle },
          ),
        );
      } else {
        setViolationGroupMessage(
          translate(
            language.startsWith('zh') ? 'zh' : 'en',
            'rsip.interaction.toleranceExhausted',
            { groupTitle: assessment.groupTitle },
          ),
        );
      }
    },
    [groups, language, nodes],
  );

  const closeViolationDialog = useCallback(() => {
    violationAttemptIdRef.current += 1;
    setViolationDialogNode(null);
    setViolationGroupMessage(undefined);
  }, []);

  const handleConfirmViolation = useCallback(
    async (payload: { reasonCode?: string; repairHint?: string }) => {
      if (!violationDialogNode) {
        return;
      }
      if (violationSaveInFlightRef.current) {
        return;
      }

      const attemptId = violationAttemptIdRef.current;
      violationSaveInFlightRef.current = true;
      try {
        await onMarkViolated(violationDialogNode.id, nodes, undefined, {
          reasonCode: payload.reasonCode,
          repairHint: payload.repairHint,
          collapseReason: payload.reasonCode,
        });

        if (attemptId === violationAttemptIdRef.current) {
          closeViolationDialog();
        }
      } finally {
        violationSaveInFlightRef.current = false;
      }
    },
    [closeViolationDialog, nodes, onMarkViolated, violationDialogNode],
  );

  const handleRestoreFromLibrary = useCallback(
    async (entryId: string, parentId?: string) => {
      const entry = policyLibrary?.find((item) => item.id === entryId);
      await onRestoreFromLibrary(entryId, parentId);
      if (entry) {
        toast.success(
          t('rsip.rsipPolicyLibrary.restored', { title: entry.title }),
        );
      }
    },
    [onRestoreFromLibrary, policyLibrary, t],
  );

  const handleTaskLinkUpsert = useCallback(
    async (nextLinks: RSIPTaskLink[]) => {
      await onUpsertTaskLinks(nextLinks);
    },
    [onUpsertTaskLinks],
  );

  const calculateConstraintPower = useCallback(
    (nodeId: string) => calculateConstraintPowerRule(nodes, nodeId),
    [nodes],
  );

  const violationDescendants = useMemo(() => {
    if (!violationDialogNode) {
      return [];
    }

    return getViolationDescendants(nodes, violationDialogNode.id, groups);
  }, [groups, nodes, violationDialogNode]);

  return {
    handleMarkExecuted,
    handleTaskLinkUpsert,
    handleRestoreFromLibrary,
    calculateConstraintPower,
    openViolationDialog,
    violationDialogNode,
    violationDescendants,
    violationGroupMessage,
    handleConfirmViolation,
    closeViolationDialog,
    onSaveNodes,
    onReinforceNode,
    linkedTaskPrompt,
    answerLinkedTask,
  };
}
