import { type Translator } from '../../i18n';
import type { StorageMode } from '../../storage/storageModeContextValue';

interface AccountModalStorageSectionProps {
  mode: StorageMode;
  canUseSupabase: boolean;
  t: Translator;
  onSwitchToLocal: () => void;
  onSwitchToSupabase: () => void;
}

export function AccountModalStorageSection({
  mode,
  canUseSupabase,
  t,
  onSwitchToLocal,
  onSwitchToSupabase,
}: AccountModalStorageSectionProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-line bg-surface-subtle p-4">
      <div>
        <h3 className="text-base font-medium text-ink">
          {t('accountModal.accountModalStorageSection.dataMode')}
        </h3>
        <p className="text-xs text-muted">
          {t(
            'accountModal.accountModalStorageSection.localModeWorksOfflineCloudModeEnablesSignInAnd',
          )}
        </p>
      </div>

      <div
        className="flex items-center space-x-2"
        role="radiogroup"
        aria-label={t('accountModal.accountModalStorageSection.dataMode')}
      >
        <button
          type="button"
          onClick={onSwitchToLocal}
          className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition duration-200 ${
            mode === 'local'
              ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
              : 'border-line bg-surface/80 text-body hover:bg-field'
          }`}
          aria-checked={mode === 'local'}
          role="radio"
        >
          {t('accountModal.accountModalStorageSection.localMode')}
        </button>
        <button
          type="button"
          onClick={onSwitchToSupabase}
          disabled={!canUseSupabase}
          className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition duration-200 ${
            mode === 'supabase'
              ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
              : 'border-line bg-surface/80 text-body hover:bg-field'
          } disabled:cursor-not-allowed disabled:opacity-50`}
          aria-checked={mode === 'supabase'}
          role="radio"
        >
          {t('accountModal.accountModalStorageSection.cloudMode')}
        </button>
      </div>

      {!canUseSupabase && (
        <p className="text-xs text-amber-700 dark:text-amber-300">
          {t(
            'accountModal.accountModalStorageSection.supabaseIsNotConfiguredSoOnlyLocalModeIs',
          )}
        </p>
      )}
    </div>
  );
}
