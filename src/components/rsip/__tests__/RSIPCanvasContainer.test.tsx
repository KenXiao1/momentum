import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import { createTranslator } from '../../../i18n/translate';
import type { RSIPNode } from '../../../types';
import { buildRSIPTree } from '../../../utils/rsipTree';
import { RSIPCanvasContainer } from '../RSIPCanvasContainer';

const createdAt = new Date('2026-01-01T00:00:00Z');
const root: RSIPNode = {
  id: 'root',
  title: 'Sleep early',
  rule: 'In bed by 23:00',
  sortOrder: 0,
  createdAt,
};
const child: RSIPNode = {
  id: 'child',
  parentId: 'root',
  title: 'No screens',
  rule: 'Phone away at 22:30',
  sortOrder: 1,
  createdAt,
};
const other: RSIPNode = {
  id: 'other',
  title: 'Exercise',
  rule: 'Change clothes on arrival',
  sortOrder: 2,
  createdAt,
};
const nodes = [root, child, other];

function renderCanvas(
  options: { nodes?: RSIPNode[]; isStrictMode?: boolean } = {},
) {
  const treeNodes = options.nodes ?? nodes;
  const onSaveNodes = vi.fn(async () => undefined);
  const onMarkFailedNode = vi.fn();
  const onMarkExecutedNode = vi.fn();
  render(
    <I18nProvider>
      <RSIPCanvasContainer
        nodes={treeNodes}
        tree={buildRSIPTree(treeNodes)}
        groups={[]}
        isStrictMode={options.isStrictMode ?? false}
        onSaveNodes={onSaveNodes}
        onMarkFailedNode={onMarkFailedNode}
        onMarkExecutedNode={onMarkExecutedNode}
        language="en"
        t={createTranslator('en')}
      />
    </I18nProvider>,
  );
  return { onSaveNodes, onMarkFailedNode, onMarkExecutedNode };
}

function card(title: string) {
  return screen.getByRole('button', { name: new RegExp(title) });
}

describe('RSIPCanvasContainer node actions', () => {
  it('sends Violate straight to the violation dialog without a second confirmation', () => {
    const { onMarkFailedNode, onSaveNodes } = renderCanvas();

    fireEvent.click(
      within(card('Sleep early')).getByRole('button', { name: /Violate/ }),
    );

    expect(onMarkFailedNode).toHaveBeenCalledWith('root');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(onSaveNodes).not.toHaveBeenCalled();
  });

  it('edits a policy in place without touching the rest of the tree', async () => {
    const { onSaveNodes } = renderCanvas();

    fireEvent.click(
      within(card('No screens')).getByRole('button', { name: 'Edit' }),
    );
    fireEvent.change(screen.getByLabelText('Rule'), {
      target: { value: 'Phone in the hallway at 22:30' },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    });

    expect(onSaveNodes).toHaveBeenCalledWith([
      root,
      expect.objectContaining({
        id: 'child',
        parentId: 'root',
        rule: 'Phone in the hallway at 22:30',
      }),
      other,
    ]);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('deletes a mistaken policy with its branch and records no violation', async () => {
    const { onSaveNodes, onMarkFailedNode } = renderCanvas();

    fireEvent.click(
      within(card('Sleep early')).getByRole('button', { name: 'Edit' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Delete this policy' }));
    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: 'Delete permanently' }),
      );
    });

    expect(onSaveNodes).toHaveBeenCalledWith([other]);
    expect(onMarkFailedNode).not.toHaveBeenCalled();
  });

  it('restarts a strict-mode policy at New when its rule is rewritten', async () => {
    const stable: RSIPNode = {
      ...child,
      stabilityPhase: 'E1',
      consecutiveExecutions: 9,
      totalExecutions: 12,
    };
    const { onSaveNodes } = renderCanvas({
      nodes: [root, stable, other],
      isStrictMode: true,
    });

    fireEvent.click(
      within(card('No screens')).getByRole('button', { name: 'Edit' }),
    );
    fireEvent.change(screen.getByLabelText('Rule'), {
      target: { value: 'Phone in the hallway at 22:30' },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    });

    expect(onSaveNodes).toHaveBeenCalledWith([
      root,
      expect.objectContaining({
        id: 'child',
        stabilityPhase: 'E0',
        consecutiveExecutions: 0,
        totalExecutions: 12,
      }),
      other,
    ]);
  });

  it("shows today's record on each card in strict mode only", () => {
    const today = new Date();
    renderCanvas({
      nodes: [{ ...root, lastExecutedAt: today }, child, other],
      isStrictMode: true,
    });

    expect(within(card('Sleep early')).getByText('Kept today')).toBeVisible();
    expect(
      within(card('Sleep early')).queryByRole('button', { name: /^Kept$/ }),
    ).not.toBeInTheDocument();
    expect(
      within(card('No screens')).getByText(/New · 7 days to next/),
    ).toBeVisible();
  });

  it('records an execution from the card without opening the card', () => {
    const { onMarkExecutedNode } = renderCanvas({ isStrictMode: true });

    fireEvent.click(
      within(card('No screens')).getByRole('button', { name: /^Kept$/ }),
    );

    expect(onMarkExecutedNode).toHaveBeenCalledWith('child');
  });

  it('keeps cards free of daily tracking in free mode', () => {
    renderCanvas({ isStrictMode: false });

    expect(
      within(card('Sleep early')).queryByRole('button', { name: /^Kept$/ }),
    ).not.toBeInTheDocument();
  });
});
