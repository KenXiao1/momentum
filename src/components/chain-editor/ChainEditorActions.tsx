import { Copy, Save } from 'lucide-react';
import type { ChainEditorFormModel } from './hooks/useChainEditorForm';
import { useI18n } from '../../i18n';
import { Button } from '../Button';

interface ChainEditorActionsProps {
  isEditing: boolean;
  onCancel: () => void;
  form: ChainEditorFormModel;
}

export function ChainEditorActions({
  isEditing,
  onCancel,
  form,
}: ChainEditorActionsProps) {
  const { t } = useI18n();

  let saveButtonLabel: string;
  if (form.isCopyMode) {
    saveButtonLabel = t('chainEditor.chainEditorActions.createCopy');
  } else if (isEditing) {
    saveButtonLabel = t('chainEditor.chainEditorActions.saveChanges');
  } else {
    saveButtonLabel = t('chainEditor.chainEditorActions.createChain');
  }

  return (
    <div className="action-buttons flex animate-scale-in gap-3 pt-4 sm:gap-6">
      <Button
        variant="secondary"
        size="lg"
        onClick={onCancel}
        className="flex-none sm:flex-1"
      >
        {t('bettingModal.bettingFormSections.cancel')}
      </Button>

      {isEditing && (
        <Button
          type="submit"
          variant="tonal"
          size="lg"
          onClick={() => form.setIsCopyMode(true)}
          className="flex-none max-sm:px-4 sm:flex-1"
          title={t('chainEditor.chainEditorActions.saveAsCopy')}
        >
          <Copy size={20} aria-hidden="true" />
          {/* Icon only on phones, so the three actions fit one row. */}
          <span className="max-sm:sr-only">
            {t('chainEditor.chainEditorActions.saveAsCopy')}
          </span>
        </Button>
      )}

      <Button type="submit" size="lg" className="flex-1">
        <Save size={20} aria-hidden="true" />
        <span>{saveButtonLabel}</span>
      </Button>
    </div>
  );
}
