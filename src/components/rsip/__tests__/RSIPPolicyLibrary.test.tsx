import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import type { RSIPLibraryEntry, RSIPTreeNode } from '../../../types';
import { RSIPPolicyLibrary } from '../RSIPPolicyLibrary';

function treeNode(
  id: string,
  title: string,
  children: RSIPTreeNode[] = [],
  depth = 0,
): RSIPTreeNode {
  return {
    id,
    title,
    rule: `${title} rule`,
    sortOrder: 0,
    createdAt: new Date('2026-12-01T00:00:00.000Z'),
    children,
    depth,
  };
}

function libraryEntry(
  overrides: Partial<RSIPLibraryEntry> = {},
): RSIPLibraryEntry {
  return {
    id: 'phone',
    title: 'No phone in bed',
    rule: 'Phone stays in the kitchen',
    cumulativeExecutionDays: 3,
    internalizationProgress: 5,
    lastActiveAt: new Date('2026-12-09T00:00:00.000Z'),
    timesUsed: 1,
    ...overrides,
  };
}

const tree = [
  treeNode('sleep', 'Sleep early', [treeNode('lights', 'Lights out', [], 1)]),
  treeNode('water', 'Drink water'),
];

function renderLibrary(entry: RSIPLibraryEntry) {
  const onRestore = vi.fn();
  render(
    <I18nProvider>
      <RSIPPolicyLibrary entries={[entry]} tree={tree} onRestore={onRestore} />
    </I18nProvider>,
  );
  return {
    onRestore,
    select: screen.getByRole('combobox', { name: 'Restore to' }),
    restore: () =>
      fireEvent.click(screen.getByRole('button', { name: 'Restore' })),
  };
}

describe('RSIPPolicyLibrary restore target', () => {
  it('defaults to the original parent while it is still in the tree', () => {
    const { select, restore, onRestore } = renderLibrary(
      libraryEntry({
        originalParentId: 'sleep',
        originalParentTitle: 'Sleep early',
      }),
    );

    expect(select).toHaveValue('sleep');
    expect(
      screen.getByRole('option', {
        name: 'Original place: Sleep early',
        selected: true,
      }),
    ).toBeInTheDocument();
    // Listed once, as the original place, not again in the tree.
    expect(
      screen.queryByRole('option', { name: 'Sleep early' }),
    ).not.toBeInTheDocument();

    restore();
    expect(onRestore).toHaveBeenCalledWith('phone', 'sleep');
  });

  it('uses the parent title the tree has now', () => {
    const { select } = renderLibrary(
      libraryEntry({
        originalParentId: 'lights',
        originalParentTitle: 'Lights off by 11',
      }),
    );

    expect(select).toHaveValue('lights');
    expect(
      screen.getByRole('option', { name: 'Original place: Lights out' }),
    ).toBeInTheDocument();
  });

  it('restores to the top level when the user picks it instead', () => {
    const { select, restore, onRestore } = renderLibrary(
      libraryEntry({ originalParentId: 'sleep' }),
    );

    fireEvent.change(select, { target: { value: '' } });
    expect(select).toHaveValue('');
    restore();

    expect(onRestore).toHaveBeenCalledWith('phone', undefined);
  });

  it('falls back to the top level and says why when the parent is gone', () => {
    const { select, restore, onRestore } = renderLibrary(
      libraryEntry({
        originalParentId: 'deleted-node',
        originalParentTitle: 'Read before bed',
      }),
    );

    expect(select).toHaveValue('');
    expect(
      screen.queryByRole('option', { name: /Original place/ }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/used to sit under “Read before bed”/),
    ).toBeVisible();

    restore();
    expect(onRestore).toHaveBeenCalledWith('phone', undefined);
  });

  it('defaults to the top level for an entry without an original parent', () => {
    const { select, restore, onRestore } = renderLibrary(libraryEntry());

    expect(select).toHaveValue('');
    expect(screen.queryByText(/used to sit under/)).not.toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'water' } });
    restore();
    expect(onRestore).toHaveBeenCalledWith('phone', 'water');
  });
});
