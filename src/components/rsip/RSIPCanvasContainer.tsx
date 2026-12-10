import { type Translator } from '../../i18n';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { RSIPNode, RSIPNodeGroup, RSIPTreeNode } from '../../types';
import {
  deleteNodeAndDescendants,
  getDescendantIds,
} from '../../utils/rsipTree';
import { applyNodeEdit, hasStabilityProgress } from '../../domain/rsip';
import { useCanvasState } from '../../hooks/useCanvasState';
import { useRSIPLayout } from './hooks/useRSIPLayout';
import { useRSIPTimers } from './hooks/useRSIPTimers';
import { useRSIPConnectors } from './hooks/useRSIPConnectors';
import { useRSIPReparent } from './hooks/useRSIPReparent';
import { useRSIPCamera } from './hooks/useRSIPCamera';
import { RSIPCanvasView, type ConfirmAction } from './RSIPCanvasView';
import {
  RSIPNodeEditDialog,
  type RSIPNodeEditPatch,
} from './RSIPNodeEditDialog';

export interface RSIPFocusRequest {
  nodeId: string;
  /** Distinguishes repeated requests for the same node. */
  nonce: number;
}

interface RSIPCanvasContainerProps {
  nodes: RSIPNode[];
  tree: RSIPTreeNode[];
  groups: RSIPNodeGroup[];
  /** A node to bring into view and highlight, such as one just created. */
  focusRequest?: RSIPFocusRequest | null;
  /** Strict mode: a changed rule sends the node back to E0. */
  isStrictMode: boolean;
  onSaveNodes: (nodes: RSIPNode[]) => void | Promise<void>;
  /** Opens the violation dialog, which states and applies the consequences. */
  onMarkFailedNode: (nodeId: string) => void;
  /** Strict mode: records today's execution from the node card. */
  onMarkExecutedNode?: (nodeId: string) => void;
  language: string;
  t: Translator;
}

export const RSIPCanvasContainer: React.FC<RSIPCanvasContainerProps> = ({
  nodes,
  tree,
  groups,
  focusRequest,
  isStrictMode,
  onSaveNodes,
  onMarkFailedNode,
  onMarkExecutedNode,
  language,
  t,
}) => {
  const { savedState, isLoaded, saveCanvasState } = useCanvasState();
  const [filterType, setFilterType] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(
    null,
  );
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

  // A type filter could hide the node a focus request points at, so a new
  // request shows every type again.
  const [seenFocusNonce, setSeenFocusNonce] = useState<number | null>(null);
  if (focusRequest && focusRequest.nonce !== seenFocusNonce) {
    setSeenFocusNonce(focusRequest.nonce);
    setFilterType(null);
  }

  const {
    nodePositions,
    containerHeight,
    layoutNodeHeight,
    filteredTree,
    nodesById,
    nodeRefs,
    setNodeRef,
  } = useRSIPLayout(nodes, tree, filterType);

  const {
    now,
    activeTimers,
    formatRemaining,
    formatMinutesLabel,
    handleStartTimer,
    confirmStopTimer,
  } = useRSIPTimers(t);

  const {
    reparentingId,
    reparentingTitle,
    relationError,
    invalidParentIds,
    hoveredChainIds,
    pinnedId,
    togglePinned,
    pinNode,
    handleHoverStart,
    handleHoverEnd,
    toggleReparenting,
    commitReparent,
    cancelReparent,
    setRelationError,
  } = useRSIPReparent({ nodes, tree, nodesById, onSaveNodes, t });

  const {
    viewportRef,
    containerRef,
    transformRef,
    latestTransformRef,
    contentBounds,
    handleTransformed,
    fitToContent,
    focusNode,
  } = useRSIPCamera({
    nodePositions,
    layoutNodeHeight,
    savedState,
    isLoaded,
    saveCanvasState,
  });

  const connectors = useRSIPConnectors({
    filteredTree,
    nodePositions,
    hoveredChainIds,
    layoutNodeHeight,
    containerRef,
    nodeRefs,
    latestTransformRef,
  });

  const handleStopTimer = useCallback((nodeId: string) => {
    setConfirmAction({ kind: 'stopTimer', nodeId });
  }, []);

  const handleConfirmAction = useCallback(() => {
    if (!confirmAction) return;
    confirmStopTimer(confirmAction.nodeId);
    setConfirmAction(null);
  }, [confirmAction, confirmStopTimer]);

  const handleCancelConfirm = useCallback(() => {
    setConfirmAction(null);
  }, []);

  const handleOpenEdit = useCallback(
    (nodeId: string) => {
      cancelReparent();
      setEditingNodeId(nodeId);
    },
    [cancelReparent],
  );

  const handleSaveEdit = useCallback(
    async (patch: RSIPNodeEditPatch) => {
      if (!editingNodeId) return;
      const now = new Date();
      await onSaveNodes(
        nodes.map((node) =>
          node.id === editingNodeId
            ? applyNodeEdit(node, patch, { strict: isStrictMode, now })
            : node,
        ),
      );
      setEditingNodeId(null);
    },
    [editingNodeId, isStrictMode, nodes, onSaveNodes],
  );

  const handleDeleteNode = useCallback(async () => {
    if (!editingNodeId) return;
    await onSaveNodes(deleteNodeAndDescendants(nodes, editingNodeId));
    setEditingNodeId(null);
  }, [editingNodeId, nodes, onSaveNodes]);

  const editingNode = editingNodeId ? nodesById.get(editingNodeId) : undefined;

  const handledFocusNonceRef = useRef<number | null>(null);
  useEffect(() => {
    if (!focusRequest) return;
    if (handledFocusNonceRef.current === focusRequest.nonce) return;
    // The node arrives with the next save; until then there is nothing to show.
    if (!nodesById.has(focusRequest.nodeId)) return;
    if (!focusNode(focusRequest.nodeId)) return;
    handledFocusNonceRef.current = focusRequest.nonce;
    pinNode(focusRequest.nodeId);
    viewportRef.current?.scrollIntoView?.({
      behavior: 'smooth',
      block: 'nearest',
    });
  }, [focusNode, focusRequest, nodesById, pinNode, viewportRef]);

  return (
    <>
      {editingNode && (
        <RSIPNodeEditDialog
          key={editingNode.id}
          node={editingNode}
          descendantCount={getDescendantIds(nodes, editingNode.id).length}
          groups={groups}
          ruleChangeResetsProgress={
            isStrictMode && hasStabilityProgress(editingNode)
          }
          onSave={handleSaveEdit}
          onDelete={handleDeleteNode}
          onClose={() => setEditingNodeId(null)}
        />
      )}
      <RSIPCanvasView
        tree={tree}
        nodePositions={nodePositions}
        connectors={connectors}
        containerHeight={containerHeight}
        contentBounds={contentBounds}
        filterType={filterType}
        confirmAction={confirmAction}
        now={now}
        activeTimers={activeTimers}
        hoveredChainIds={hoveredChainIds}
        pinnedId={pinnedId}
        reparentingId={reparentingId}
        invalidParentIds={invalidParentIds}
        reparentingTitle={reparentingTitle}
        relationError={relationError}
        language={language}
        t={t}
        viewportRef={viewportRef}
        containerRef={containerRef}
        transformRef={transformRef}
        onFilterTypeChange={setFilterType}
        onConfirmAction={handleConfirmAction}
        onCancelConfirm={handleCancelConfirm}
        onTransformed={handleTransformed}
        onFitToContent={fitToContent}
        onTogglePinned={togglePinned}
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
        onToggleReparent={toggleReparenting}
        onCommitReparent={commitReparent}
        onCancelReparent={cancelReparent}
        onSetRelationError={setRelationError}
        onMarkFailed={onMarkFailedNode}
        onEditNode={handleOpenEdit}
        onMarkExecuted={isStrictMode ? onMarkExecutedNode : undefined}
        onStartTimer={handleStartTimer}
        onStopTimer={handleStopTimer}
        setNodeRef={setNodeRef}
        formatRemaining={formatRemaining}
        formatMinutesLabel={formatMinutesLabel}
      />
    </>
  );
};
