import type { ActiveSession, Chain } from '../../types';
import { CheckCircle, Settings } from 'lucide-react';
import { useI18n } from '../../i18n';
import { Button } from '../Button';

interface FocusModeControlsProps {
  session: ActiveSession;
  chain: Chain;
  isDurationless: boolean;
  hasReachedMinimum: boolean;
  onPauseClick: () => void;
  onEarlyCompleteClick: () => void;

  autoResumeAt: number | null;
  resumeCountdown: number;
  elapsedPauseTime: number;
  onResumeNow: () => void;
  onCancelAutoResume: () => void;
}

export function FocusModeControls({
  session,
  chain,
  isDurationless,
  hasReachedMinimum,
  onPauseClick,
  onEarlyCompleteClick,
  autoResumeAt,
  resumeCountdown,
  elapsedPauseTime,
  onResumeNow,
  onCancelAutoResume,
}: FocusModeControlsProps) {
  const { t } = useI18n();
  return (
    <>
      {!session.isPaused && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {isDurationless ? (
            <>
              <Button variant="secondary" size="lg" onClick={onPauseClick}>
                <Settings size={16} />
                <span>{t('focusMode.focusModeControls.pause')}</span>
              </Button>
              {(!chain.minimumDuration || chain.minimumDuration === 0) && (
                <Button size="lg" onClick={onEarlyCompleteClick}>
                  <CheckCircle size={20} />
                  <span>{t('focusMode.focusModeControls.complete')}</span>
                </Button>
              )}

              {chain.minimumDuration && chain.minimumDuration > 0 && (
                <>
                  {!hasReachedMinimum ? (
                    <button
                      type="button"
                      onClick={onEarlyCompleteClick}
                      className="focus-ring flex min-h-12 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
                    >
                      <CheckCircle size={16} />
                      <span>
                        {t('focusMode.focusModeControls.completeEarly')}
                      </span>
                    </button>
                  ) : (
                    <Button size="lg" onClick={onEarlyCompleteClick}>
                      <CheckCircle size={20} />
                      <span>{t('focusMode.focusModeControls.complete')}</span>
                    </Button>
                  )}
                </>
              )}
            </>
          ) : (
            <>
              <Button variant="secondary" size="lg" onClick={onPauseClick}>
                <Settings size={16} />
                <span>{t('focusMode.focusModeControls.pause')}</span>
              </Button>
              <button
                type="button"
                onClick={onEarlyCompleteClick}
                className="focus-ring flex min-h-12 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3 font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
              >
                <CheckCircle size={16} />
                <span>{t('focusMode.focusModeControls.completeEarly')}</span>
              </button>
            </>
          )}
        </div>
      )}

      {session.isPaused && (
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-body">
            {autoResumeAt
              ? t(
                  'focusMode.focusModeControls.pausedAutoResumeInResumeCountdownMinutesMResumeCountdownSecondsS',
                  {
                    resumeCountdownMinutes: Math.floor(resumeCountdown / 60),
                    resumeCountdownSeconds: resumeCountdown % 60,
                  },
                )
              : t(
                  'focusMode.focusModeControls.pausedForElapsedPauseTimeMinutesMElapsedPauseTimeSecondsS',
                  {
                    elapsedPauseTimeMinutes: Math.floor(elapsedPauseTime / 60),
                    elapsedPauseTimeSeconds: elapsedPauseTime % 60,
                  },
                )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" onClick={onResumeNow}>
              {t('focusMode.focusModeControls.resume')}
            </Button>
            {autoResumeAt && (
              <Button
                variant="secondary"
                size="lg"
                onClick={onCancelAutoResume}
              >
                {t('focusMode.focusModeControls.cancelAutoResume')}
              </Button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
