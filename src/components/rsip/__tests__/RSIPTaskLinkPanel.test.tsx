import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import { createUnitChain } from '../../../test/factories';
import type { RSIPNode, RSIPTaskLink } from '../../../types';
import { RSIPTaskLinkPanel } from '../RSIPTaskLinkPanel';

const node: RSIPNode = {
  id: 'node-1',
  title: 'Policy',
  rule: 'Do it',
  sortOrder: 0,
  createdAt: new Date('2026-01-01T00:00:00Z'),
};
const chain = createUnitChain({ id: 'chain-1', name: 'Task' });

function renderPanel(
  props: Partial<React.ComponentProps<typeof RSIPTaskLinkPanel>> = {},
) {
  const onUpsertLinks = props.onUpsertLinks ?? vi.fn();
  render(
    <I18nProvider>
      <RSIPTaskLinkPanel
        links={[]}
        nodes={[node]}
        chains={[chain]}
        onUpsertLinks={onUpsertLinks}
        {...props}
      />
    </I18nProvider>,
  );
  return onUpsertLinks;
}

describe('RSIPTaskLinkPanel', () => {
  it('builds a task-to-policy link as a sentence', () => {
    const onUpsertLinks = renderPanel();

    fireEvent.change(screen.getByLabelText('Choose a task'), {
      target: { value: chain.id },
    });
    fireEvent.change(screen.getByLabelText('Choose a policy'), {
      target: { value: node.id },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add link' }));

    expect(screen.getByText('When task')).toBeVisible();
    expect(onUpsertLinks).toHaveBeenCalledWith([
      expect.objectContaining({
        rsipNodeId: node.id,
        chainId: chain.id,
        chainKind: 'unit',
        triggerEvent: 'task_completed',
        effect: 'mark_rsip_executed',
        isActive: true,
      }),
    ]);
  });

  it('describes, toggles and deletes existing links while fixed to a chain', () => {
    const link: RSIPTaskLink = {
      id: 'link-1',
      rsipNodeId: node.id,
      chainId: chain.id,
      chainKind: 'unit',
      triggerEvent: 'task_completed',
      effect: 'mark_rsip_executed',
      automation: 'auto',
      isActive: true,
      updatedAt: new Date('2026-01-01T00:00:00Z'),
    };
    const onUpsertLinks = vi.fn();
    renderPanel({ links: [link], fixedChainId: chain.id, onUpsertLinks });
    const sentence =
      'When task “Task” is completed, automatically mark “Policy” as kept.';
    expect(screen.getByText(sentence)).toBeVisible();
    expect(screen.queryByLabelText('Choose a task')).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('switch', { name: `Link active: ${sentence}` }),
    );
    expect(onUpsertLinks).toHaveBeenCalledWith([
      expect.objectContaining({ id: link.id, isActive: false }),
    ]);
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onUpsertLinks).toHaveBeenLastCalledWith([]);
  });

  it('replaces empty menus with one line when there is nothing to link', () => {
    renderPanel({ chains: [] });

    expect(
      screen.getByText(/Once you have a task, you can set it to mark a policy/),
    ).toBeVisible();
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
    expect(screen.queryByText('No links yet.')).not.toBeInTheDocument();
  });

  it('asks for a policy first when the tree is empty', () => {
    renderPanel({ nodes: [] });

    expect(screen.getByText(/Add a policy first/)).toBeVisible();
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
  });
});
