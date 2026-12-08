import { useEffect, useRef, useState } from 'react';
import type { Translator } from '../../i18n';
import type { ScheduledSession } from '../../types';
import {
  getEndingSoonWarningSeconds,
  getTimeRemaining,
} from '../../domain/scheduling';
import { systemNotificationService } from '../../services/platform/SystemNotificationService';
import { fireAndForget } from '../../utils/fireAndForget';
import { soundManager } from '../../utils/soundManager';

interface UseScheduleCountdownOptions {
  scheduledSession?: ScheduledSession;
  /** Name shown in the notifications. */
  name: string;
  /** Auxiliary duration (minutes) that decides whether to warn before expiry. */
  warningDurationMinutes: number;
  t: Translator;
  /** Send the "ending soon" and "expired" system notifications. */
  notify: boolean;
  /** Play the timer-finished sound when the schedule expires. */
  playSound: boolean;
}

/**
 * Ticks the remaining seconds of a scheduled session once per second. The
 * warning notification, the expiry notification and the expiry sound each fire
 * at most once per schedule (chain and schedule time), however many ticks
 * pass after expiry.
 */
export function useScheduleCountdown({
  scheduledSession,
  name,
  warningDurationMinutes,
  t,
  notify,
  playSound,
}: UseScheduleCountdownOptions): { timeRemaining: number } {
  const [timeRemaining, setTimeRemaining] = useState(0);
  const warnedKeyRef = useRef<string | null>(null);
  const expiredKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!scheduledSession) return;

    const { chainId } = scheduledSession;
    const scheduleKey = `${chainId}:${scheduledSession.scheduledAt.getTime()}`;
    const warningThreshold = getEndingSoonWarningSeconds(
      warningDurationMinutes,
    );

    const updateTimer = () => {
      const remaining = getTimeRemaining(scheduledSession.expiresAt);
      setTimeRemaining(remaining);

      if (
        notify &&
        warningThreshold &&
        remaining > 0 &&
        remaining <= warningThreshold &&
        warnedKeyRef.current !== scheduleKey
      ) {
        warnedKeyRef.current = scheduleKey;
        const minutes = Math.max(1, Math.ceil(remaining / 60));
        fireAndForget(
          systemNotificationService.notifyScheduleWarning(
            name,
            t('chainCard.useChainCard.minutesMin', { minutes }),
            chainId,
          ),
          { label: 'schedule-warning-notification' },
        );
      }

      if (remaining <= 0 && expiredKeyRef.current !== scheduleKey) {
        expiredKeyRef.current = scheduleKey;
        if (notify) {
          fireAndForget(
            systemNotificationService.notifyScheduleFailed(name, chainId),
            { label: 'schedule-failed-notification' },
          );
        }
        if (playSound) soundManager.playTimerFinished();
      }
    };

    updateTimer();
    const interval = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(interval);
  }, [scheduledSession, name, warningDurationMinutes, t, notify, playSound]);

  return { timeRemaining };
}
