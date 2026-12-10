import { type Translator } from '../i18n';
import React from 'react';
import { Download, Upload, X, FileText } from 'lucide-react';
import type { ImportExportImportOptions } from '../services/ImportExportService';
import { ExportTab } from './import-export-modal/ExportTab';
import {
  FileUploadSection,
  ImportInfoBox,
  ImportOptionsSection,
  ManualInputSection,
} from './import-export-modal/ImportFields';
import {
  ImportButton,
  ImportStatusDisplay,
} from './import-export-modal/ImportStatusControls';
import type { ImportStatus } from './import-export-modal/types';
import { DialogShell } from './shared/DialogShell';

interface ImportExportModalViewProps {
  chainsCount: number;
  activeTab: 'export' | 'import';
  importData: string;
  importStatus: ImportStatus;
  importError: string;
  importOptions: ImportExportImportOptions;
  language: 'zh' | 'en';
  onTabChange: (tab: 'export' | 'import') => void;
  onImportDataChange: (data: string) => void;
  onImportOptionsChange: (options: ImportExportImportOptions) => void;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenFile?: () => void;
  onExport: () => void;
  exportFailed?: boolean;
  onImport: () => void;
  onClose: () => void;
  t: Translator;
}

export const ImportExportModalView: React.FC<ImportExportModalViewProps> = ({
  chainsCount,
  activeTab,
  importData,
  importStatus,
  importError,
  importOptions,
  language,
  onTabChange,
  onImportDataChange,
  onImportOptionsChange,
  onFileUpload,
  onOpenFile,
  onExport,
  exportFailed = false,
  onImport,
  onClose,
  t,
}) => {
  const isImportDisabled =
    !importData.trim() ||
    importStatus === 'success' ||
    importStatus === 'checking-auth' ||
    importStatus === 'creating-session' ||
    importStatus === 'importing';

  const isImporting =
    importStatus === 'checking-auth' ||
    importStatus === 'creating-session' ||
    importStatus === 'importing';

  return (
    <DialogShell
      titleId="import-export-modal-title"
      onClose={onClose}
      className="w-full max-w-2xl animate-scale-in overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-2xl sm:p-6"
    >
      <ModalHeader onClose={onClose} t={t} />
      <TabNavigation activeTab={activeTab} onTabChange={onTabChange} t={t} />

      {activeTab === 'export' && (
        <ExportTab
          chainsCount={chainsCount}
          onExport={onExport}
          exportFailed={exportFailed}
          language={language}
          t={t}
        />
      )}

      {activeTab === 'import' && (
        <ImportTab
          importData={importData}
          importStatus={importStatus}
          importError={importError}
          importOptions={importOptions}
          isImportDisabled={isImportDisabled}
          isImporting={isImporting}
          onImportDataChange={onImportDataChange}
          onImportOptionsChange={onImportOptionsChange}
          onFileUpload={onFileUpload}
          onOpenFile={onOpenFile}
          onImport={onImport}
          t={t}
        />
      )}
    </DialogShell>
  );
};

const ModalHeader: React.FC<{
  onClose: () => void;
  t: Translator;
}> = ({ onClose, t }) => (
  <div className="mb-8 flex items-center justify-between">
    <div className="flex items-center space-x-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10">
        <FileText className="text-primary-500" size={24} />
      </div>
      <div>
        <h2
          id="import-export-modal-title"
          className="text-2xl font-bold text-ink"
        >
          {t('importExportModalView.dataManagement')}
        </h2>
        <p className="font-mono text-sm tracking-wide text-gray-500">
          {t('importExportModalView.dataManagementVariant2')}
        </p>
      </div>
    </div>
    <button
      type="button"
      onClick={onClose}
      aria-label={t('accountModal.close')}
      className="rounded-xl p-2 text-gray-400 transition-colors duration-200 hover:bg-surface-subtle hover:text-body"
    >
      <X size={20} />
    </button>
  </div>
);

interface TabNavigationProps {
  activeTab: 'export' | 'import';
  onTabChange: (tab: 'export' | 'import') => void;
  t: Translator;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  onTabChange,
  t,
}) => (
  <div className="mb-8 flex rounded-2xl bg-surface-subtle p-1">
    <button
      type="button"
      onClick={() => onTabChange('export')}
      className={`flex flex-1 items-center justify-center space-x-2 rounded-xl px-4 py-3 font-medium transition duration-300 ${
        activeTab === 'export'
          ? 'bg-field text-ink shadow-xs'
          : 'text-muted hover:text-gray-900 dark:hover:text-slate-200'
      }`}
    >
      <Download size={16} />
      <span>{t('importExportModalView.export')}</span>
    </button>
    <button
      type="button"
      onClick={() => onTabChange('import')}
      className={`flex flex-1 items-center justify-center space-x-2 rounded-xl px-4 py-3 font-medium transition duration-300 ${
        activeTab === 'import'
          ? 'bg-field text-ink shadow-xs'
          : 'text-muted hover:text-gray-900 dark:hover:text-slate-200'
      }`}
    >
      <Upload size={16} />
      <span>{t('importExportModalView.import')}</span>
    </button>
  </div>
);

interface ImportTabProps {
  importData: string;
  importStatus: ImportStatus;
  importError: string;
  importOptions: ImportExportImportOptions;
  isImportDisabled: boolean;
  isImporting: boolean;
  onImportDataChange: (data: string) => void;
  onImportOptionsChange: (options: ImportExportImportOptions) => void;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenFile?: () => void;
  onImport: () => void;
  t: Translator;
}

const ImportTab: React.FC<ImportTabProps> = ({
  importData,
  importStatus,
  importError,
  importOptions,
  isImportDisabled,
  isImporting,
  onImportDataChange,
  onImportOptionsChange,
  onFileUpload,
  onOpenFile,
  onImport,
  t,
}) => (
  <div className="space-y-6">
    <ImportInfoBox t={t} />
    <FileUploadSection onFileUpload={onFileUpload} t={t} />
    {onOpenFile && <SystemFilePickerButton onOpenFile={onOpenFile} t={t} />}
    <ManualInputSection
      importData={importData}
      onImportDataChange={onImportDataChange}
      t={t}
    />
    <ImportOptionsSection
      importOptions={importOptions}
      onImportOptionsChange={onImportOptionsChange}
      t={t}
    />
    <ImportStatusDisplay
      importStatus={importStatus}
      importError={importError}
      t={t}
    />
    <ImportButton
      importStatus={importStatus}
      isImportDisabled={isImportDisabled}
      isImporting={isImporting}
      onImport={onImport}
      t={t}
    />
  </div>
);

const SystemFilePickerButton: React.FC<{
  onOpenFile: () => void;
  t: Translator;
}> = ({ onOpenFile, t }) => (
  <button
    type="button"
    onClick={onOpenFile}
    className="rounded-xl border border-line px-4 py-2 text-sm text-body transition-colors hover:bg-surface-subtle"
  >
    {t('importExportModalView.useSystemFilePicker')}
  </button>
);
