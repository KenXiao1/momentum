import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nProvider } from '../../../i18n';
import { translate } from '../../../i18n/translate';
import { InterruptConfirmDialog } from '../InterruptConfirmDialog';

function renderDialog() {
  localStorage.setItem('language', 'en');
  const onCancel = vi.fn();
  const onConfirm = vi.fn();
  render(
    <I18nProvider>
      <InterruptConfirmDialog
        isOpen
        onCancel={onCancel}
        onConfirm={onConfirm}
      />
    </I18nProvider>,
  );
  return { onCancel, onConfirm };
}

describe('InterruptConfirmDialog', () => {
  it('is a named, described alert dialog with focus on the safe action', () => {
    renderDialog();

    const dialog = screen.getByRole('alertdialog', {
      name: translate('en', 'focusMode.interruptConfirmDialog.interruptTask'),
    });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleDescription(
      translate(
        'en',
        'focusMode.interruptConfirmDialog.interruptingWillFailTheTaskAndResetYourMain',
      ),
    );
    expect(
      screen.getByRole('button', {
        name: translate('en', 'bettingModal.bettingFormSections.cancel'),
      }),
    ).toHaveFocus();
  });

  it('cancels with Escape instead of interrupting', async () => {
    const user = userEvent.setup();
    const { onCancel, onConfirm } = renderDialog();

    await user.keyboard('{Escape}');

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
