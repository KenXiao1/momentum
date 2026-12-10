import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LongPressInterruptButton } from '../LongPressInterruptButton';

function renderButton() {
  const onInterrupt = vi.fn();
  render(
    <LongPressInterruptButton
      label="Hold to interrupt"
      onInterrupt={onInterrupt}
    />,
  );
  const button = screen.getByRole('button', { name: 'Hold to interrupt' });
  return { button, onInterrupt };
}

describe('LongPressInterruptButton', () => {
  it('ignores a short pointer click', async () => {
    const user = userEvent.setup();
    const { button, onInterrupt } = renderButton();

    await user.click(button);

    expect(onInterrupt).not.toHaveBeenCalled();
  });

  it('interrupts once after a pointer hold, not again on release', () => {
    vi.useFakeTimers();
    try {
      const { button, onInterrupt } = renderButton();

      fireEvent.pointerDown(button);
      act(() => vi.advanceTimersByTime(700));
      fireEvent.pointerUp(button);
      fireEvent.click(button, { detail: 1 });

      expect(onInterrupt).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it.each(['{Enter}', ' '])(
    'interrupts from the keyboard with %s',
    async (key) => {
      const user = userEvent.setup();
      const { button, onInterrupt } = renderButton();

      await user.tab();
      expect(button).toHaveFocus();
      await user.keyboard(key);

      expect(onInterrupt).toHaveBeenCalledTimes(1);
    },
  );
});
