import { type Translator } from '../../i18n';
import type React from 'react';
import { AlertCircle, CheckCircle, Upload } from 'lucide-react';
import type { ImportStatus } from './types';
import { Button } from '../Button';

type Tr = Translator;

export const ImportStatusDisplay: React.FC<{
  importStatus: ImportStatus;
  importError: string;
  t: Tr;
}> = ({ importStatus, importError, t }) => {
  if (importStatus === 'idle') return null;
  const statusConfig = {
    'checking-auth': {
      bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700/50',
      text: 'text-blue-700 dark:text-blue-300',
      message: t('importExportModal.importStatusControls.verifyingYourAccount'),
      spinner: true,
    },
    'creating-session': {
      bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700/50',
      text: 'text-blue-700 dark:text-blue-300',
      message: t(
        'importExportModal.importStatusControls.creatingASafeImportSession',
      ),
      spinner: true,
    },
    importing: {
      bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700/50',
      text: 'text-blue-700 dark:text-blue-300',
      message: t('importExportModal.importStatusControls.importingDataSafely'),
      spinner: true,
    },
    success: {
      bg: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700/50',
      text: 'text-green-700 dark:text-green-300',
      message: t(
        'importExportModal.importStatusControls.importSuccessfulTheChainsHaveBeenAdded',
      ),
      spinner: false,
    },
    error: {
      bg: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700/50',
      text: 'text-red-700 dark:text-red-300',
      message: '',
      spinner: false,
    },
  }[importStatus];
  if (importStatus === 'error') {
    return (
      <div className={`${statusConfig.bg} rounded-2xl border p-4`}>
        <div className={`flex items-start space-x-3 ${statusConfig.text}`}>
          <AlertCircle size={20} className="mt-0.5" />
          <div>
            <p className="mb-1 font-medium">
              {t('importExportModal.importStatusControls.importFailed')}
            </p>
            <p className="text-sm">{importError}</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`${statusConfig.bg} rounded-2xl border p-4`}>
      <div className={`flex items-center space-x-3 ${statusConfig.text}`}>
        {statusConfig.spinner ? (
          <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-blue-600" />
        ) : (
          <CheckCircle size={20} />
        )}
        <span className="font-medium">{statusConfig.message}</span>
      </div>
    </div>
  );
};

export const ImportButton: React.FC<{
  importStatus: ImportStatus;
  isImportDisabled: boolean;
  isImporting: boolean;
  onImport: () => void;
  t: Tr;
}> = ({ importStatus, isImportDisabled, isImporting, onImport, t }) => {
  const textByStatus: Partial<Record<ImportStatus, string>> = {
    'checking-auth': t('importExportModal.importStatusControls.verifying'),
    'creating-session': t(
      'importExportModal.importStatusControls.creatingSession',
    ),
    importing: t('importExportModal.importStatusControls.importing'),
  };
  const text =
    textByStatus[importStatus] ??
    t('importExportModal.importStatusControls.importData');
  return (
    <div className="text-center">
      <Button
        size="lg"
        onClick={onImport}
        disabled={isImportDisabled}
        aria-label={t(
          'importExportModal.importStatusControls.importDataVariant2',
        )}
        className="mx-auto"
      >
        {isImporting ? (
          <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-white" />
        ) : (
          <Upload size={20} />
        )}
        <span>{text}</span>
      </Button>
    </div>
  );
};
