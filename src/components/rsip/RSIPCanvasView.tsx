import { type Translator } from '../../i18n';
import React from 'react';
import type { RSIPTreeNode } from '../../types';
import type { RSIPConnector } from './RSIPTree';
import type { NodePosition } from './hooks/useRSIPLayout';
import { ConfirmationDialog } from '../ConfirmationDialog';
import { RSIPFilters } from './RSIPFilters';
import { RSIPTree } from './RSIPTree';
import type { ReactZoomPanPinchContentRef } from 'react-zoom-pan-pinch';

export type ConfirmAction = { kind: 'stopTimer'; nodeId: string };

interface RSIPCanvasViewProps {
  tree: RSIPTreeNode[];
  nodePositions: Record<string, NodePosition>;
  connectors: RSIPConnector[];
  containerHeight: number;
  contentBounds: {
    minX: number;
    minY: number;
    width: number;
    height: number;
  } | null;
  filterType: string | null;
  confirmAction: ConfirmAction | null;
  now: number;
  activeTimers: Record<string, number>;
  hoveredChainIds: Set<string>;
  pinnedId: string | null;
  reparentingId: string | null;
  invalidParentIds: Set<string>;
  reparentingTitle: string | null;
  relationError: string | null;
  language: string;
  t: Translator;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  transformRef: React.RefObject<ReactZoomPanPinchContentRef | null>;
  onFilterTypeChange: (type: string | null) => void;
  onConfirmAction: () => void;
  onCancelConfirm: () => void;
  onTransformed: (state: {
    scale: number;
    positionX: number;
    positionY: number;
  }) => void;
  onFitToContent: () => void;
  onTogglePinned: (nodeId: string) => void;
  onHoverStart: (nodeId: string) => void;
  onHoverEnd: () => void;
  onToggleReparent: (nodeId: string) => void;
  onCommitReparent: (childId: string, parentId?: string) => void;
  onCancelReparent: () => void;
  onSetRelationError: (next: string | null) => void;
  onMarkFailed: (nodeId: string) => void;
  onEditNode: (nodeId: string) => void;
  onMarkExecuted?: (nodeId: string) => void;
  onStartTimer: (nodeId: string, minutes: number) => void;
  onStopTimer: (nodeId: string) => void;
  setNodeRef: (nodeId: string, el: HTMLDivElement | null) => void;
  formatRemaining: (ms: number) => string;
  formatMinutesLabel: (minutes: number) => string;
}

export const RSIPCanvasView: React.FC<RSIPCanvasViewProps> = ({
  tree,
  nodePositions,
  connectors,
  containerHeight,
  contentBounds,
  filterType,
  confirmAction,
  now,
  activeTimers,
  hoveredChainIds,
  pinnedId,
  reparentingId,
  invalidParentIds,
  reparentingTitle,
  relationError,
  language,
  t,
  viewportRef,
  containerRef,
  transformRef,
  onFilterTypeChange,
  onConfirmAction,
  onCancelConfirm,
  onTransformed,
  onFitToContent,
  onTogglePinned,
  onHoverStart,
  onHoverEnd,
  onToggleReparent,
  onCommitReparent,
  onCancelReparent,
  onSetRelationError,
  onMarkFailed,
  onEditNode,
  onMarkExecuted,
  onStartTimer,
  onStopTimer,
  setNodeRef,
  formatRemaining,
  formatMinutesLabel,
}) => {
  return (
    <>
      <ConfirmationDialog
        isOpen={confirmAction !== null}
        title={t('rsip.rsipCanvasView.stopTimer')}
        message={t('rsip.rsipCanvasView.stopTheTimer')}
        confirmText={t('rsip.rsipCanvasView.stop')}
        cancelText={t('bettingModal.bettingFormSections.cancel')}
        confirmButtonClass="bg-amber-500 hover:bg-amber-600"
        onConfirm={onConfirmAction}
        onCancel={onCancelConfirm}
      />

      <RSIPFilters
        filterType={filterType}
        onFilterTypeChange={onFilterTypeChange}
        language={language}
        t={t}
      />

      <RSIPTree
        tree={tree}
        nodePositions={nodePositions}
        connectors={connectors}
        containerHeight={containerHeight}
        contentBounds={contentBounds}
        viewportRef={viewportRef}
        containerRef={containerRef}
        transformRef={transformRef}
        onTransformed={onTransformed}
        onFitToContent={onFitToContent}
        now={now}
        activeTimers={activeTimers}
        hoveredChainIds={hoveredChainIds}
        pinnedId={pinnedId}
        reparentingId={reparentingId}
        invalidParentIds={invalidParentIds}
        reparentingTitle={reparentingTitle}
        relationError={relationError}
        onTogglePinned={onTogglePinned}
        onHoverStart={onHoverStart}
        onHoverEnd={onHoverEnd}
        onToggleReparent={onToggleReparent}
        onCommitReparent={onCommitReparent}
        onCancelReparent={onCancelReparent}
        onSetRelationError={onSetRelationError}
        onMarkFailed={onMarkFailed}
        onEditNode={onEditNode}
        onMarkExecuted={onMarkExecuted}
        onStartTimer={onStartTimer}
        onStopTimer={onStopTimer}
        setNodeRef={setNodeRef}
        formatRemaining={formatRemaining}
        formatMinutesLabel={formatMinutesLabel}
        t={t}
      />
    </>
  );
};
