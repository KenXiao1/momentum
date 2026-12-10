import { createTranslator } from '../../../i18n/translate';
import { createState } from '../hooks/__tests__/testHelpers';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RSIPTreeTab } from '../RSIPTreeTab';
import type { RSIPViewModel } from '../hooks/useRSIPViewModel';

vi.mock('../RSIPModeSwitch', () => ({
  RSIPModeSwitch: ({
    onModeChange,
  }: {
    onModeChange: (mode: 'free' | 'strict') => void;
  }) => (
    <button type="button" onClick={() => onModeChange('free')}>
      mode-switch
    </button>
  ),
}));

vi.mock('../RSIPForm', () => ({
  RSIPForm: ({
    onCreateGroup,
    onAdd,
  }: {
    onCreateGroup?: (draft: { title: string; faultTolerance: number }) => void;
    onAdd: () => void;
  }) => (
    <div>
      <button
        type="button"
        onClick={() => onCreateGroup?.({ title: 'Group', faultTolerance: 1 })}
      >
        create-group
      </button>
      <button type="button" onClick={onAdd}>
        add-node
      </button>
    </div>
  ),
}));

vi.mock('../RSIPSplitModeSection', () => ({
  RSIPSplitModeSection: ({ onAddSplitRow }: { onAddSplitRow: () => void }) => (
    <button type="button" onClick={onAddSplitRow}>
      split-section
    </button>
  ),
}));

vi.mock('../RSIPCanvasContainer', () => ({
  RSIPCanvasContainer: ({
    onMarkFailedNode,
    onMarkExecutedNode,
  }: {
    onMarkFailedNode: (nodeId: string) => void;
    onMarkExecutedNode: (nodeId: string) => void;
  }) => (
    <div>
      <button type="button" onClick={() => onMarkFailedNode('node-1')}>
        rsip-canvas
      </button>
      <button type="button" onClick={() => onMarkExecutedNode('node-1')}>
        canvas-kept
      </button>
    </div>
  ),
}));

vi.mock('../RSIPTodayList', () => ({
  RSIPTodayList: ({
    nodes,
    onMarkExecuted,
    onMarkViolated,
    onReinforce,
  }: {
    nodes: { id: string }[];
    onMarkExecuted: (nodeId: string) => void;
    onMarkViolated: (node: { id: string }) => void;
    onReinforce?: (nodeId: string) => void;
  }) => (
    <div>
      <button type="button" onClick={() => onMarkExecuted('node-1')}>
        today-kept
      </button>
      <button type="button" onClick={() => onMarkViolated(nodes[0])}>
        today-violated
      </button>
      <button type="button" onClick={() => onReinforce?.('node-1')}>
        today-reinforce
      </button>
    </div>
  ),
}));

vi.mock('../RSIPTaskLinkPanel', () => ({
  RSIPTaskLinkPanel: ({
    onUpsertLinks,
  }: {
    onUpsertLinks: (links: unknown[]) => void | Promise<void>;
  }) => (
    <button type="button" onClick={() => onUpsertLinks([])}>
      task-link-panel
    </button>
  ),
}));

function createModel(overrides: Partial<RSIPViewModel> = {}): RSIPViewModel {
  const node = {
    id: 'node-1',
    title: 'Node 1',
    rule: 'Rule 1',
    sortOrder: 1,
    createdAt: new Date('2026-03-07T00:00:00.000Z'),
  };

  return {
    ...createState(),
    language: 'en',
    t: createTranslator('en'),
    nodes: [node],
    meta: {},
    groups: [],
    taskLinks: [],
    chains: [],
    tree: [],
    currentMode: 'strict',
    isStrictMode: true,
    hasOpenedToday: false,
    canAddToday: true,
    selectedParentId: undefined,
    setSelectedParentId: vi.fn(),
    selectedGroupId: undefined,
    setSelectedGroupId: vi.fn(),
    title: '',
    setTitle: vi.fn(),
    rule: '',
    setRule: vi.fn(),
    createUseTimer: false,
    setCreateUseTimer: vi.fn(),
    createTimerMinutes: 15,
    setCreateTimerMinutes: vi.fn(),
    createType: 'policy',
    setCreateType: vi.fn(),
    createEmoji: '📜',
    setCreateEmoji: vi.fn(),
    createIsPassive: false,
    setCreateIsPassive: vi.fn(),
    splitMode: false,
    setSplitMode: vi.fn(),
    splitGoal: '',
    setSplitGoal: vi.fn(),
    splitItems: [],
    setSplitItems: vi.fn(),
    splitTemplateKeys: ['sleep'],
    handleModeChange: vi.fn(),
    handleRecordTreeOpened: vi.fn(async () => undefined),
    handleCreateGroup: vi.fn(async () => undefined),
    handleAddSingle: vi.fn(),
    handleApplySplitTemplate: vi.fn(),
    handleAddSplitRow: vi.fn(),
    handleSubmitSplit: vi.fn(),
    handleMarkExecuted: vi.fn(async () => [node]),
    handleTaskLinkUpsert: vi.fn(async () => undefined),
    handleRestoreFromLibrary: vi.fn(async () => undefined),
    calculateConstraintPower: vi.fn(() => ({
      descendantCount: 0,
      failureCost: 1,
    })),
    openViolationDialog: vi.fn(),
    violationDialogNode: null,
    violationDescendants: [],
    violationGroupMessage: undefined,
    handleConfirmViolation: vi.fn(async () => undefined),
    closeViolationDialog: vi.fn(),
    onSaveNodes: vi.fn(),
    onReinforceNode: vi.fn(async () => [node]),
    linkedTaskPrompt: null,
    answerLinkedTask: vi.fn(),
    ...overrides,
  };
}

describe('RSIPTreeTab', () => {
  it('delegates orchestration to the view model and child sections', () => {
    const model = createModel();

    render(<RSIPTreeTab model={model} />);

    fireEvent.click(screen.getByRole('button', { name: 'mode-switch' }));
    fireEvent.click(screen.getByRole('button', { name: 'create-group' }));
    fireEvent.click(screen.getByRole('button', { name: 'add-node' }));
    fireEvent.click(screen.getByRole('button', { name: 'split-section' }));
    fireEvent.click(screen.getByRole('button', { name: 'rsip-canvas' }));
    fireEvent.click(screen.getByRole('button', { name: 'canvas-kept' }));
    fireEvent.click(screen.getByRole('button', { name: 'today-kept' }));
    fireEvent.click(screen.getByRole('button', { name: 'today-violated' }));
    fireEvent.click(screen.getByRole('button', { name: 'today-reinforce' }));
    fireEvent.click(screen.getByRole('button', { name: 'task-link-panel' }));

    expect(model.handleModeChange).toHaveBeenCalledWith('free');
    expect(model.handleCreateGroup).toHaveBeenCalledWith({
      title: 'Group',
      faultTolerance: 1,
    });
    expect(model.handleAddSingle).toHaveBeenCalledTimes(1);
    expect(model.handleAddSplitRow).toHaveBeenCalledTimes(1);
    expect(model.openViolationDialog).toHaveBeenCalledTimes(2);
    expect(model.openViolationDialog).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'node-1' }),
    );
    expect(model.handleMarkExecuted).toHaveBeenCalledTimes(2);
    expect(model.handleMarkExecuted).toHaveBeenCalledWith('node-1');
    expect(model.onReinforceNode).toHaveBeenCalledWith(
      'node-1',
      model.nodes,
      1,
    );
    expect(model.handleTaskLinkUpsert).toHaveBeenCalledWith([]);
  });

  it('records the daily opening by itself in strict mode, once', () => {
    const model = createModel();

    const { rerender } = render(<RSIPTreeTab model={model} />);
    rerender(<RSIPTreeTab model={{ ...model }} />);

    expect(model.handleRecordTreeOpened).toHaveBeenCalledOnce();
  });

  it('does not record an opening in free mode or when today is already recorded', () => {
    const free = createModel({ isStrictMode: false, currentMode: 'free' });
    const opened = createModel({ hasOpenedToday: true });

    render(<RSIPTreeTab model={free} />);
    render(<RSIPTreeTab model={opened} />);

    expect(free.handleRecordTreeOpened).not.toHaveBeenCalled();
    expect(opened.handleRecordTreeOpened).not.toHaveBeenCalled();
  });

  it('explains the tree and offers templates while it is empty', () => {
    const model = createModel({ nodes: [] });

    render(<RSIPTreeTab model={model} />);

    expect(
      screen.getByRole('heading', { name: 'How the policy tree works' }),
    ).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Sleep template' }));

    expect(model.setSplitMode).toHaveBeenCalledWith(true);
    expect(model.handleApplySplitTemplate).toHaveBeenCalledWith('sleep');
  });

  it('hides the introduction once the tree has policies', () => {
    render(<RSIPTreeTab model={createModel()} />);

    expect(
      screen.queryByRole('heading', { name: 'How the policy tree works' }),
    ).not.toBeInTheDocument();
  });
});
