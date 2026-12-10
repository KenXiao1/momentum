import { InlineTranslation } from '../shared/InlineTranslation';
import { type Translator } from '../../i18n';
import type React from 'react';
import { CheckCircle, Download } from 'lucide-react';
import { Button } from '../Button';

export const ExportTab: React.FC<{
  chainsCount: number;
  language: 'zh' | 'en';
  onExport: () => void;
  exportFailed?: boolean;
  t: Translator;
}> = ({ chainsCount, onExport, exportFailed = false, t }) => (
  <div className="space-y-6">
    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-700/50 dark:bg-blue-900/20">
      <h3 className="mb-3 text-lg font-bold text-blue-900 dark:text-blue-100">
        {t('importExportModal.exportTab.exportYourData')}
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-blue-700 dark:text-blue-300">
        {t(
          'importExportModal.exportTab.exportSavesAllYourCurrentDataIncludingChainsStats',
        )}
      </p>
      <div className="space-y-2">
        {[
          t('importExportModal.exportTab.chainConfigStats'),
          t('importExportModal.exportTab.completionHistory'),
          t('importExportModal.exportTab.fullRsipDataset'),
          t('importExportModal.exportTab.petState'),
          t('importExportModal.exportTab.exceptionRules'),
        ].map((text) => (
          <div
            key={text}
            className="flex items-center space-x-2 text-blue-600 dark:text-blue-400"
          >
            <CheckCircle size={16} />
            <span className="text-sm">{text}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="text-center">
      <p className="mb-4 text-muted">
        <InlineTranslation
          text={
            chainsCount === 1
              ? t('export.chainCountOne', { count: '[[count]]' })
              : t('export.chainCountMany', { count: '[[count]]' })
          }
          values={{
            count: (
              <span className="font-bold text-primary-500">{chainsCount}</span>
            ),
          }}
        />
      </p>
      <Button
        size="lg"
        onClick={onExport}
        aria-label={t('importExportModal.exportTab.exportAsJson')}
        className="mx-auto"
      >
        <Download size={20} />
        <span>{t('importExportModal.exportTab.exportAsJson')}</span>
      </Button>
      {exportFailed && (
        <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">
          {t('importExportModal.exportTab.exportFailed')}
        </p>
      )}
    </div>
  </div>
);
