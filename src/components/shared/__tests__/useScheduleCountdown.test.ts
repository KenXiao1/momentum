import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTranslator } from '../../../i18n/translate';
import type { ScheduledSession } from '../../../types';
import { useScheduleCountdown } from '../useScheduleCountdown';

const mocks = vi.hoisted(() => ({
  notifyScheduleWarning: vi.fn(async () => undefined),
  notifyScheduleFailed: vi.fn(async () => undefined),
  playTimerFinished: vi.fn(),
}));

vi.mock('../../../services/platform/SystemNotificationService', () => ({
  systemNotificationService: {
    notifyScheduleWarning: mocks.notifyScheduleWarning,
    notifyScheduleFailed: mocks.notifyScheduleFailed,
  },
}));

vi.mock('../../../utils/soundManager', () => ({
  soundManager: { playTimerFinished: mocks.playTimerFinished },
}));

const NOW = new Date('2026-12-08T10:00:00.000Z');
const t = createTranslator('en');

function session(expiresInSeconds: number): ScheduledSession {
  return {
    chainId: 'unit-1',
    scheduledAt: new Date(NOW.getTime() - 60_000),
    expiresAt: new Date(NOW.getTime() + expiresInSeconds * 1000),
    auxiliarySignal: 'bell',
  };
}

describe('useScheduleCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('fires the expiry notification and sound once however many ticks pass', () => {
    renderHook(() =>
      useScheduleCountdown({
        scheduledSession: session(2),
        name: 'Reading',
        warningDurationMinutes: 10,
        t,
        notify: true,
        playSound: true,
      }),
    );

    act(() => {
      vi.advanceTimersByTime(7000);
    });

    expect(mocks.notifyScheduleFailed).toHaveBeenCalledTimes(1);
    expect(mocks.notifyScheduleFailed).toHaveBeenCalledWith(
      'Reading',
      'unit-1',
    );
    expect(mocks.playTimerFinished).toHaveBeenCalledTimes(1);
  });

  it('only plays the sound when notifications are off', () => {
    const { result } = renderHook(() =>
      useScheduleCountdown({
        scheduledSession: session(30),
        name: 'Reading',
        warningDurationMinutes: 10,
        t,
        notify: false,
        playSound: true,
      }),
    );
    expect(result.current.timeRemaining).toBe(30);

    act(() => {
      vi.advanceTimersByTime(35_000);
    });

    expect(result.current.timeRemaining).toBe(0);
    expect(mocks.playTimerFinished).toHaveBeenCalledTimes(1);
    expect(mocks.notifyScheduleWarning).not.toHaveBeenCalled();
    expect(mocks.notifyScheduleFailed).not.toHaveBeenCalled();
  });
});
