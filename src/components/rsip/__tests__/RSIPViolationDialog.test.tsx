import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import type { RSIPNode } from '../../../types';
import { RSIPViolationDialog } from '../RSIPViolationDialog';

function node(overrides: Partial<RSIPNode> = {}): RSIPNode {
  return {
    id: overrides.id ?? 'node-1',
    title: overrides.title ?? 'Sleep early',
    rule: 'In bed by 23:00',
    sortOrder: 0,
    createdAt: new Date('2026-01-01T00:00:00Z'),
    ...overrides,
  };
}

function renderDialog(target: RSIPNode, descendants: RSIPNode[] = []) {
  render(
    <I18nProvider>
      <RSIPViolationDialog
        isOpen
        node={target}
        descendants={descendants}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />
    </I18nProvider>,
  );
}

describe('RSIPViolationDialog', () => {
  it('says a lone policy moves to the restorable library, not that it is gone', () => {
    renderDialog(node());

    const dialog = screen.getByRole('alertdialog');
    expect(dialog).toHaveAccessibleDescription(
      'The violation is recorded in your stats and cannot be withdrawn.',
    );
    expect(
      screen.getByText(
        'This policy leaves the tree and moves to the policy library. You can restore it there, but its stability phase and streak restart from zero.',
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText('Also removed:')).not.toBeInTheDocument();
  });

  it('counts and lists every other policy removed with it', () => {
    renderDialog(node(), [
      node({ id: 'child', title: 'No screens after 22:30' }),
      node({ id: 'peer', title: 'Fixed wake-up' }),
    ]);

    expect(
      screen.getByText(/This policy and the 2 listed below leave the tree/),
    ).toBeInTheDocument();
    expect(screen.getByText('Also removed:')).toBeInTheDocument();
    expect(screen.getByText(/No screens after 22:30/)).toBeInTheDocument();
    expect(screen.getByText(/Fixed wake-up/)).toBeInTheDocument();
  });

  it('explains that reinforcement absorbs the violation and keeps the branch', () => {
    renderDialog(node({ reinforcementLevel: 2 }), [
      node({ id: 'child', title: 'Kept child' }),
    ]);

    expect(
      screen.getByText(
        /only removes one layer \(\+2 → \+1\)\. The policy stays\./,
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText('Also removed:')).not.toBeInTheDocument();
  });
});
