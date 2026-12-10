import { type Translator } from '../../i18n';
import React from 'react';
import { Save } from 'lucide-react';
import { Button } from '../Button';

interface ActionButtonsProps {
  isEditing: boolean;
  onCancel: () => void;
  t: Translator;
}

export const ActionButtons: React.FC<ActionButtonsProps> = React.memo(
  ({ isEditing, onCancel, t }) => (
    <div className="action-buttons flex animate-scale-in gap-3 pt-4 sm:gap-6">
      <Button
        variant="secondary"
        size="lg"
        onClick={onCancel}
        className="flex-none sm:flex-1"
      >
        {t('bettingModal.bettingFormSections.cancel')}
      </Button>
      <Button type="submit" size="lg" className="flex-1">
        <Save size={20} aria-hidden="true" />
        <span>
          {isEditing
            ? t('chainEditor.chainEditorActions.saveChanges')
            : t('taskGroupEditor.actionButtons.createGroup')}
        </span>
      </Button>
    </div>
  ),
);

ActionButtons.displayName = 'ActionButtons';
