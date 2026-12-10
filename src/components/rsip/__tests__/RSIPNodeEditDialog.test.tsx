import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import type { RSIPNode, RSIPNodeGroup } from '../../../types';
import { RSIPNodeEditDialog } from '../RSIPNodeEditDialog';

const node: RSIPNode = {
  id: 'node-1',
  title: 'Sleep early',
  rule: 'In bed by 23:00',
  sortOrder: 0,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  type: 'policy',
  emoji: '📜',
  useTimer: true,
  timerMinutes: 20,
  groupId: 'group-1',
};
const group: RSIPNodeGroup = {
  id: 'group-1',
  title: 'Evening',
  faultTolerance: 1,
  createdAt: new Date('2026-01-01T00:00:00Z'),
};

function renderDialog(
  props: Partial<React.ComponentProps<typeof RSIPNodeEditDialog>> = {},
) {
  const handlers = {
    onSave: vi.fn(async () => undefined),
    onDelete: vi.fn(async () => undefined),
    onClose: vi.fn(),
  };
  render(
    <I18nProvider>
      <RSIPNodeEditDialog
        node={node}
        descendantCount={0}
        groups={[group]}
        {...handlers}
        {...props}
      />
    </I18nProvider>,
  );
  return { ...handlers, ...props };
}

describe('RSIPNodeEditDialog', () => {
  it('saves trimmed wording with the other settings it was opened with', async () => {
    const { onSave } = renderDialog();

    fireEvent.change(screen.getByLabelText('Policy title'), {
      target: { value: '  Sleep by eleven  ' },
    });
    fireEvent.change(screen.getByLabelText('Rule'), {
      target: { value: ' Lights off at 23:00 ' },
    });
    fireEvent.change(screen.getByLabelText('Type'), {
      target: { value: 'habit' },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    });

    expect(onSave).toHaveBeenCalledWith({
      title: 'Sleep by eleven',
      rule: 'Lights off at 23:00',
      type: 'habit',
      emoji: '🔄',
      useTimer: true,
      timerMinutes: 20,
      isPassive: false,
      groupId: 'group-1',
    });
  });

  it('refuses an empty title instead of saving it', async () => {
    const { onSave } = renderDialog();

    fireEvent.change(screen.getByLabelText('Policy title'), {
      target: { value: '   ' },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    });

    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Title and rule are both required.',
    );
  });

  it('drops the timer length when the timer is switched off', async () => {
    const { onSave } = renderDialog();

    fireEvent.click(screen.getByRole('switch', { name: 'Enable timer' }));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    });

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ useTimer: false, timerMinutes: undefined }),
    );
  });

  it('warns that a new rule restarts the policy only when strict progress is at stake', () => {
    renderDialog({ ruleChangeResetsProgress: true });
    const warning =
      /Strict mode: a new rule is a new commitment\. Saving sends this policy back to New/;

    fireEvent.change(screen.getByLabelText('Policy title'), {
      target: { value: 'Renamed' },
    });
    expect(screen.queryByText(warning)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Rule'), {
      target: { value: 'In bed by 22:30' },
    });
    expect(screen.getByText(warning)).toBeInTheDocument();
    expect(screen.getByLabelText('Rule')).toHaveAccessibleDescription(warning);
  });

  it('does not warn about rule changes when nothing would be reset', () => {
    renderDialog({ ruleChangeResetsProgress: false });

    fireEvent.change(screen.getByLabelText('Rule'), {
      target: { value: 'In bed by 22:30' },
    });

    expect(
      screen.queryByText(/a new rule is a new commitment/),
    ).not.toBeInTheDocument();
  });

  it('deletes only after a second, explicit confirmation naming the branch', async () => {
    const { onDelete } = renderDialog({ descendantCount: 2 });

    fireEvent.click(screen.getByRole('button', { name: 'Delete this policy' }));
    expect(onDelete).not.toHaveBeenCalled();
    const question = screen.getByText(
      'Permanently delete “Sleep early” and the 2 policies under it? This cannot be undone.',
    );
    // Focus starts on the safe choice inside the confirmation, not on Delete.
    const confirmation = question.parentElement as HTMLElement;
    expect(
      within(confirmation).getByRole('button', { name: 'Cancel' }),
    ).toHaveFocus();

    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: 'Delete permanently' }),
      );
    });

    expect(onDelete).toHaveBeenCalledOnce();
  });

  it('keeps the dialog open with a retry message when the save fails', async () => {
    const { onClose } = renderDialog({
      onSave: vi.fn(async () => {
        throw new Error('offline');
      }),
    });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Could not save. Try again.',
    );
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
    expect(onClose).not.toHaveBeenCalled();
  });
});
