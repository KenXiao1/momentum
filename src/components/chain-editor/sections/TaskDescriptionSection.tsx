import { AlignLeft } from 'lucide-react';
import { SettingSection } from '../../SettingSection';
import type { ChainEditorFormModel } from '../hooks/useChainEditorForm';
import { useI18n } from '../../../i18n';

interface TaskDescriptionSectionProps {
  form: ChainEditorFormModel;
}

export function TaskDescriptionSection({ form }: TaskDescriptionSectionProps) {
  const { t } = useI18n();

  return (
    <SettingSection
      title={t('chainEditor.description.title')}
      titleId="task-description-label"
      icon={<AlignLeft className="text-gray-500" size={20} />}
      description={t('chainEditor.description.hint')}
    >
      <div className="bento-card animate-scale-in">
        <textarea
          id="task-description"
          aria-labelledby="task-description-label"
          name="taskDescription"
          value={form.description}
          onChange={(e) => form.setDescription(e.target.value)}
          placeholder={t('chainEditor.description.placeholder')}
          rows={4}
          className="w-full resize-none rounded-2xl border border-line bg-surface-subtle px-6 py-4 leading-relaxed text-ink placeholder-faint transition duration-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden"
          required
        />
      </div>
    </SettingSection>
  );
}
