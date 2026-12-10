import { useState } from 'react';
import type { Translator } from '../../i18n';
import { getErrorReportingEnabled } from '../../utils/local-preferences/errorReporting';
import { setErrorReporting } from '../../utils/errorReporting';
import { Switch } from '../Switch';

/** Lets the user opt in to sending crash reports; off until they choose. */
export function AccountModalErrorReportingSection({ t }: { t: Translator }) {
  const [enabled, setEnabled] = useState(getErrorReportingEnabled);
  const [saving, setSaving] = useState(false);

  const toggle = async (next: boolean) => {
    setSaving(true);
    setEnabled(next);
    try {
      await setErrorReporting(next);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-2 rounded-2xl border border-line bg-surface-subtle p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-medium text-ink">
            {t('settings.errorReporting.title')}
          </h3>
          <p className="text-xs text-muted">
            {t('settings.errorReporting.description')}
          </p>
        </div>
        <Switch
          checked={enabled}
          onCheckedChange={toggle}
          loading={saving}
          disabled={saving}
          aria-label={t('settings.errorReporting.title')}
        />
      </div>
    </div>
  );
}
