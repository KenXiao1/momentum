import { useEffect, useRef } from 'react';
import { RSIPCanvasContainer } from './RSIPCanvasContainer';
import { RSIPForm } from './RSIPForm';
import { RSIPIntroCard } from './RSIPIntroCard';
import { RSIPModeSwitch } from './RSIPModeSwitch';
import { RSIPSplitModeSection } from './RSIPSplitModeSection';
import { RSIPTaskLinkPanel } from './RSIPTaskLinkPanel';
import { RSIPTodayList } from './RSIPTodayList';
import type { RSIPViewModel } from './hooks/useRSIPViewModel';
import { fireAndForget } from '../../utils/fireAndForget';

interface RSIPTreeTabProps {
  model: RSIPViewModel;
}

export function RSIPTreeTab({ model }: RSIPTreeTabProps) {
  const splitSectionRef = useRef<HTMLElement>(null);
  const parentTitle = model.selectedParentId
    ? model.nodes.find((node) => node.id === model.selectedParentId)?.title
    : undefined;

  // Being on this page is the daily check-in; there is nothing to click.
  const { isStrictMode, hasOpenedToday, handleRecordTreeOpened } = model;
  const recordedOpenOnRef = useRef<string | null>(null);
  useEffect(() => {
    if (!isStrictMode || hasOpenedToday) return;
    const today = new Date().toDateString();
    if (recordedOpenOnRef.current === today) return;
    recordedOpenOnRef.current = today;
    fireAndForget(handleRecordTreeOpened(), {
      label: 'record-rsip-tree-opened',
    });
  }, [handleRecordTreeOpened, hasOpenedToday, isStrictMode]);

  const markExecuted = (nodeId: string) =>
    fireAndForget(model.handleMarkExecuted(nodeId), {
      label: 'mark-rsip-node-executed',
    });

  const startFromTemplate = (templateKey: string) => {
    model.setSplitMode(true);
    model.handleApplySplitTemplate(templateKey);
    requestAnimationFrame(() =>
      splitSectionRef.current?.scrollIntoView?.({
        behavior: 'smooth',
        block: 'start',
      }),
    );
  };

  return (
    <>
      <div className="mb-6">
        <RSIPModeSwitch
          mode={model.currentMode}
          openStreak={model.meta.treeOpenStreak}
          onModeChange={(mode) =>
            fireAndForget(model.handleModeChange(mode), {
              label: 'change-rsip-mode',
            })
          }
        />
      </div>

      {model.nodes.length === 0 && (
        <RSIPIntroCard
          templateKeys={model.splitTemplateKeys}
          onStartFromTemplate={startFromTemplate}
          t={model.t}
        />
      )}

      <RSIPForm
        tree={model.tree}
        meta={model.meta}
        canAddToday={model.canAddToday}
        selectedParentId={model.selectedParentId}
        setSelectedParentId={model.setSelectedParentId}
        title={model.title}
        setTitle={model.setTitle}
        rule={model.rule}
        setRule={model.setRule}
        createUseTimer={model.createUseTimer}
        setCreateUseTimer={model.setCreateUseTimer}
        createTimerMinutes={model.createTimerMinutes}
        setCreateTimerMinutes={model.setCreateTimerMinutes}
        createType={model.createType}
        setCreateType={model.setCreateType}
        setCreateEmoji={model.setCreateEmoji}
        groups={model.groups}
        selectedGroupId={model.selectedGroupId}
        setSelectedGroupId={model.setSelectedGroupId}
        createIsPassive={model.createIsPassive}
        setCreateIsPassive={model.setCreateIsPassive}
        onCreateGroup={model.handleCreateGroup}
        onAdd={() =>
          fireAndForget(model.handleAddSingle(), {
            label: 'add-rsip-node',
          })
        }
        language={model.language}
        t={model.t}
      />

      <RSIPSplitModeSection
        ref={splitSectionRef}
        isStrictMode={model.isStrictMode}
        parentTitle={parentTitle}
        splitMode={model.splitMode}
        setSplitMode={model.setSplitMode}
        splitGoal={model.splitGoal}
        setSplitGoal={model.setSplitGoal}
        splitItems={model.splitItems}
        setSplitItems={model.setSplitItems}
        splitTemplateKeys={model.splitTemplateKeys}
        onApplySplitTemplate={model.handleApplySplitTemplate}
        onAddSplitRow={model.handleAddSplitRow}
        onSubmitSplit={() =>
          fireAndForget(model.handleSubmitSplit(), {
            label: 'submit-rsip-split',
          })
        }
        canAddToday={model.canAddToday}
        t={model.t}
      />

      <RSIPCanvasContainer
        nodes={model.nodes}
        tree={model.tree}
        groups={model.groups}
        focusRequest={model.focusRequest}
        isStrictMode={model.isStrictMode}
        onSaveNodes={model.onSaveNodes}
        onMarkExecutedNode={markExecuted}
        onMarkFailedNode={(nodeId: string) => {
          const target = model.nodes.find((item) => item.id === nodeId);
          if (target) {
            model.openViolationDialog(target);
          }
        }}
        language={model.language}
        t={model.t}
      />

      {model.isStrictMode && model.nodes.length > 0 && (
        <RSIPTodayList
          nodes={model.nodes}
          groups={model.groups}
          now={new Date()}
          onMarkExecuted={markExecuted}
          onMarkViolated={model.openViolationDialog}
          onReinforce={
            model.onReinforceNode
              ? (nodeId) => {
                  const reinforceNode = model.onReinforceNode;
                  if (!reinforceNode) return;
                  fireAndForget(reinforceNode(nodeId, model.nodes, 1), {
                    label: 'reinforce-rsip-node',
                  });
                }
              : undefined
          }
        />
      )}

      <div className="mt-8">
        <RSIPTaskLinkPanel
          links={model.taskLinks}
          nodes={model.nodes}
          chains={model.chains}
          onUpsertLinks={(nextLinks) => model.handleTaskLinkUpsert(nextLinks)}
        />
      </div>
    </>
  );
}
