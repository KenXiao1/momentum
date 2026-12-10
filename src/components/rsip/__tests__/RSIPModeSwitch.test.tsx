import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../i18n';
import type { RSIPMode } from '../../../types';
import { RSIPModeSwitch } from '../RSIPModeSwitch';

function renderSwitch(mode: RSIPMode, openStreak?: number) {
  const onModeChange = vi.fn();
  render(
    <I18nProvider>
      <RSIPModeSwitch
        mode={mode}
        onModeChange={onModeChange}
        openStreak={openStreak}
      />
    </I18nProvider>,
  );
  return onModeChange;
}

describe('RSIPModeSwitch', () => {
  it('explains the current mode in visible text', () => {
    renderSwitch('strict', 4);

    expect(screen.getByRole('button', { name: 'Strict' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(
      screen.getByText(/at most one new policy a day/, { exact: false }),
    ).toBeVisible();
    expect(screen.getByText(/Tree opened 4 days in a row/)).toBeVisible();
  });

  it('asks before leaving strict mode and stays on cancel', () => {
    const onModeChange = renderSwitch('strict');

    fireEvent.click(screen.getByRole('button', { name: 'Free' }));
    expect(
      screen.getByRole('heading', { name: 'Switch to free mode?' }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: 'Stay strict' }));
    expect(onModeChange).not.toHaveBeenCalled();
    expect(
      screen.queryByRole('heading', { name: 'Switch to free mode?' }),
    ).not.toBeInTheDocument();
  });

  it('switches to free mode once confirmed', () => {
    const onModeChange = renderSwitch('strict');

    fireEvent.click(screen.getByRole('button', { name: 'Free' }));
    fireEvent.click(screen.getByRole('button', { name: 'Switch to free' }));

    expect(onModeChange).toHaveBeenCalledWith('free');
  });

  it('enters strict mode without a confirmation', () => {
    const onModeChange = renderSwitch('free');

    fireEvent.click(screen.getByRole('button', { name: 'Strict' }));

    expect(onModeChange).toHaveBeenCalledWith('strict');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
