import { useState } from 'react';
import { useI18n } from '../i18n';
import { toError } from '../utils/errorMessage';
import { logger } from '../utils/logger';
import { Button } from './Button';

interface InterruptedOperationRecoveryProps {
  /** Saves a backup of this device's data; resolves `false` if cancelled. */
  onExport: () => Promise<boolean>;
  /** Drops the unfinished operation and loads the current data. */
  onContinue: () => Promise<void>;
}

/**
 * Shown when local storage holds an unfinished save that newer data has
 * overtaken. Retrying cannot succeed, so the user keeps a backup first and
 * then continues with the current data.
 */
export function InterruptedOperationRecovery({
  onExport,
  onContinue,
}: InterruptedOperationRecoveryProps) {
  const { t } = useI18n();
  const [status, setStatus] = useState<
    'idle' | 'exported' | 'exportFailed' | 'continueFailed'
  >('idle');
  const [busy, setBusy] = useState(false);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
    } finally {
      setBusy(false);
    }
  };

  const exportBackup = () =>
    run(async () => {
      try {
        if (await onExport()) setStatus('exported');
      } catch (error) {
        logger.error(
          'RECOVERY',
          'Backup export failed',
          undefined,
          toError(error),
        );
        setStatus('exportFailed');
      }
    });

  const continueWithCurrentData = () =>
    run(async () => {
      try {
        await onContinue();
      } catch (error) {
        logger.error(
          'RECOVERY',
          'Discarding the interrupted operation failed',
          undefined,
          toError(error),
        );
        setStatus('continueFailed');
      }
    });

  return (
    <div className="bg-background flex min-h-screen items-center justify-center px-4">
      <div role="alert" className="max-w-md text-center">
        <h2 className="mb-2 text-2xl font-bold text-ink">
          {t('interruptedOperation.title')}
        </h2>
        <p className="mb-6 text-sm text-muted">
          {t('interruptedOperation.description')}
        </p>
        <div className="flex flex-col items-center gap-3">
          <Button onClick={exportBackup} disabled={busy}>
            {t('interruptedOperation.export')}
          </Button>
          <button
            type="button"
            onClick={continueWithCurrentData}
            disabled={busy}
            className="focus-ring rounded-xl border border-line-strong px-5 py-2 text-sm font-medium text-body disabled:opacity-60"
          >
            {t('interruptedOperation.continue')}
          </button>
        </div>
        {status === 'exported' && (
          <p className="mt-4 text-sm text-green-700 dark:text-green-400">
            {t('interruptedOperation.exported')}
          </p>
        )}
        {status === 'exportFailed' && (
          <p className="mt-4 text-sm text-red-600 dark:text-red-400">
            {t('interruptedOperation.exportFailed')}
          </p>
        )}
        {status === 'continueFailed' && (
          <p className="mt-4 text-sm text-red-600 dark:text-red-400">
            {t('interruptedOperation.continueFailed')}
          </p>
        )}
      </div>
    </div>
  );
}
