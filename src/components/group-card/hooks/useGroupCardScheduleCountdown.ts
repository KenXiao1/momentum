import { type Translator } from '../../../i18n';
import type { ChainTreeNode, ScheduledSession } from '../../../types';
import { useScheduleCountdown } from '../../shared/useScheduleCountdown';

export function useGroupCardScheduleCountdown(params: {
  scheduledSession?: ScheduledSession;
  group: ChainTreeNode;
  nextUnit: ChainTreeNode | null;
  t: Translator;
}) {
  const { scheduledSession, group, nextUnit, t } = params;
  return useScheduleCountdown({
    scheduledSession,
    name: group.name,
    warningDurationMinutes: nextUnit
      ? nextUnit.auxiliaryDuration
      : group.auxiliaryDuration,
    t,
    notify: true,
    playSound: false,
  });
}
