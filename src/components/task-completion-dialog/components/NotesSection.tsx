import { type Translator } from '../../../i18n';
import React from 'react';
import { MessageSquare } from 'lucide-react';

export const NotesSection: React.FC<{
  t: Translator;
  isVisible: boolean;
  notes: string;
  onNotesChange: (value: string) => void;
  onNotesKeyDown: (event: React.KeyboardEvent) => void;
  notesTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  onShowNotes: () => void;
}> = ({
  t,
  isVisible,
  notes,
  onNotesChange,
  onNotesKeyDown,
  notesTextareaRef,
  onShowNotes,
}) => {
  if (isVisible) {
    return (
      <div className="animate-slide-down">
        <div className="mb-3 flex items-center space-x-2">
          <MessageSquare className="text-muted" size={16} />
          <label className="text-sm font-medium text-body">
            {t('taskCompletionDialog.notesSection.notesOptional')}
          </label>
        </div>
        <textarea
          ref={notesTextareaRef}
          name="notes"
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          onKeyDown={onNotesKeyDown}
          placeholder={t(
            'taskCompletionDialog.notesSection.addMoreDetailsOrThoughts',
          )}
          rows={3}
          aria-label={t('chainDetail.chainDetailHistory.notes')}
          className="w-full resize-none rounded-xl border border-line-strong bg-field px-4 py-3 text-ink placeholder-faint transition focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-hidden"
        />
        <p className="mt-1 text-xs text-muted">
          {t(
            'taskCompletionDialog.notesSection.ctrlEnterToCompleteEscToCancel',
          )}
        </p>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onShowNotes}
      aria-label={t('taskCompletionDialog.notesSection.addNotes')}
      className="text-sm text-muted transition-colors hover:text-body"
    >
      {t('taskCompletionDialog.notesSection.addNotesVariant2')}
    </button>
  );
};
