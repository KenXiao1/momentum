import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import { RSIPGroupDialog } from '../RSIPGroupDialog';

function renderDialog(onCreate = vi.fn(async () => undefined)) {
  const onClose = vi.fn();
  render(
    <I18nProvider>
      <RSIPGroupDialog onCreate={onCreate} onClose={onClose} />
    </I18nProvider>,
  );
  return { onCreate, onClose };
}

const submit = () =>
  act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Create group' }));
  });

describe('RSIPGroupDialog', () => {
  it('creates a group from the form and closes', async () => {
    const { onCreate, onClose } = renderDialog();

    fireEvent.change(screen.getByLabelText('Group name'), {
      target: { value: '  Evening  ' },
    });
    fireEvent.change(screen.getByLabelText('Violations allowed'), {
      target: { value: '2' },
    });
    await submit();

    expect(onCreate).toHaveBeenCalledWith({
      title: 'Evening',
      faultTolerance: 2,
      emoji: '🧱',
    });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('explains what the allowed violations mean as the number changes', () => {
    renderDialog();
    const tolerance = screen.getByLabelText('Violations allowed');

    expect(tolerance).toHaveAccessibleDescription(
      /The first 1 policies of this group lost to violations/,
    );
    fireEvent.change(tolerance, { target: { value: '0' } });
    expect(tolerance).toHaveAccessibleDescription(
      /any violation in this group moves the whole group/,
    );
  });

  it('asks for a name instead of creating an unnamed group', async () => {
    const { onCreate, onClose } = renderDialog();

    await submit();

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Give the group a name.',
    );
    expect(onCreate).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('stays open with an error when saving fails', async () => {
    const { onClose } = renderDialog(
      vi.fn(async () => {
        throw new Error('offline');
      }),
    );

    fireEvent.change(screen.getByLabelText('Group name'), {
      target: { value: 'Evening' },
    });
    await submit();

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Could not create the group. Try again.',
    );
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Create group' })).toBeEnabled();
  });
});
