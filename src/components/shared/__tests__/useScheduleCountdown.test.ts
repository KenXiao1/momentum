import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTranslator } from '../../../i18n/translate';
import { loadUiTextCatalogs } from '../../../test/i18n';
import type { ScheduledSession } from '../../../types';
import type { NotificationPayload } from '../../../utils/platform-adapters/types';

const native = vi.hoisted(() => ({
  show: vi.fn(async (_payload: NotificationPayload) => undefined),
}));
// The native notification boundary: supported and already permitted.
vi.mock('../../../utils/platform-capabilities/center', () => ({
  getPlatformCapabilityCenter: () => ({
    getCapabilities: async () => ({
      notification: { supported: true, togglePlacement: 'settings' },
    }),
    notification: {
      getPermissionState: async () => 'granted',
      show: native.show,
    },
  }),
}));

/** Frequencies of the tones the sound manager starts through Web Audio. */
const tones: number[] = [];

/** The browser's Web Audio API, reduced to what the sound manager calls. */
class FakeAudioContext {
  state = 'running';
  currentTime = 0;
  destination = {};
  resume() {}
  createOscillator() {
    let frequency = 0;
    return {
      type: 'sine',
      frequency: {
        setValueAtTime: (value: number) => {
          frequency = value;
        },
      },
      connect: () => undefined,
      start: () => {
        tones.push(frequency);
      },
      stop: () => undefined,
    };
  }
  createGain() {
    return {
      gain: {
        setValueAtTime: () => undefined,
        linearRampToValueAtTime: () => undefined,
        exponentialRampToValueAtTime: () => undefined,
      },
      connect: () => undefined,
    };
  }
}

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

/**
 * Loads the hook with system notifications switched on, so the real
 * notification service and sound manager decide what reaches the device.
 */
async function load() {
  vi.resetModules();
  await loadUiTextCatalogs();
  localStorage.setItem('language', 'en');
  localStorage.setItem('notifications_enabled', 'true');
  const { systemNotificationService } =
    await import('../../../services/platform/SystemNotificationService');
  await systemNotificationService.init();
  return import('../useScheduleCountdown');
}

describe('useScheduleCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    vi.stubGlobal('AudioContext', FakeAudioContext);
    tones.length = 0;
    native.show.mockClear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('fires the expiry notification and sound once however many ticks pass', async () => {
    const { useScheduleCountdown } = await load();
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

    await act(async () => {
      await vi.advanceTimersByTimeAsync(7000);
    });

    // One "ending soon" warning on the first tick, then one expiry notice;
    // both carry the chain's stable tag so a repeat would replace them.
    expect(native.show.mock.calls.map(([options]) => options)).toEqual([
      expect.objectContaining({ tag: 'schedule-warning:unit-1' }),
      expect.objectContaining({
        tag: 'schedule-failed:unit-1',
        body: '"Reading" schedule expired. Adjudication required.',
      }),
    ]);
    // A single timer-finished double beep.
    expect(tones).toEqual([880, 880]);
  });

  it('only plays the sound when notifications are off', async () => {
    const { useScheduleCountdown } = await load();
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

    await act(async () => {
      await vi.advanceTimersByTimeAsync(35_000);
    });

    expect(result.current.timeRemaining).toBe(0);
    expect(tones).toEqual([880, 880]);
    expect(native.show).not.toHaveBeenCalled();
  });
});
