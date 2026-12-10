import { Copy, Layers, Tag } from 'lucide-react';
import { SettingSection } from '../../SettingSection';
import type { ChainEditorFormModel } from '../hooks/useChainEditorForm';
import { useI18n } from '../../../i18n';
import type { ChainTagsContextValue } from '../../chain-tags/ChainTagsContext';
import { TagPicker } from '../../chain-tags/TagPicker';

interface BasicInfoSectionProps {
  form: ChainEditorFormModel;
  tags: ChainTagsContextValue | null;
}

export function BasicInfoSection({ form, tags }: BasicInfoSectionProps) {
  const { t } = useI18n();

  return (
    <SettingSection
      title={t('chainEditor.basicInfoSection.basicInfo')}
      icon={<Tag className="text-primary-500" size={20} />}
      description={t(
        'chainEditor.basicInfoSection.setTheBasicDetailsOfThisChain',
      )}
    >
      <div className="bento-card animate-scale-in">
        <div className="mb-4">
          <label
            htmlFor="chain-name"
            className="mb-2 block text-lg font-semibold text-ink"
          >
            {t('chainEditor.basicInfoSection.chainName')}
          </label>
          <p className="mb-4 text-sm text-muted">
            {t(
              'chainEditor.basicInfoSection.giveYourChainAClearAndRecognizableName',
            )}
          </p>
        </div>
        <input
          type="text"
          id="chain-name"
          name="chainName"
          value={form.name}
          onChange={(e) => form.setName(e.target.value)}
          placeholder={t(
            'chainEditor.basicInfoSection.eGLearnPythonWorkout30MinutesDistractionFreeWriting',
          )}
          className="w-full rounded-2xl border border-line bg-surface-subtle px-6 py-4 text-ink placeholder-faint transition duration-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-hidden"
          required
        />
      </div>

      {tags && (
        <div className="bento-card animate-scale-in">
          <div className="mb-4">
            <h3
              id="chain-tags-heading"
              className="mb-2 block text-lg font-semibold text-ink"
            >
              {t('chainTags.section')}
            </h3>
            <p className="mb-4 text-sm text-muted">
              {t('chainTags.sectionHint')}
            </p>
          </div>
          <TagPicker
            tagSet={tags.tagSet}
            selectedIds={form.tagIds}
            onChange={form.setTagIds}
            onCreate={tags.createTag}
            onUpdate={tags.updateTag}
            onDelete={tags.deleteTag}
            t={t}
          />
        </div>
      )}

      {form.parentId && (
        <div className="bento-card animate-scale-in border-l-4 border-l-blue-500 bg-blue-50/50 dark:bg-blue-900/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Layers className="text-blue-500" size={24} />
              <div>
                <h4 className="text-lg font-bold text-ink">
                  {t('chainEditor.basicInfoSection.groupMembership')}
                </h4>
                <p className="text-sm text-muted">
                  {t(
                    'chainEditor.basicInfoSection.thisTaskCurrentlyBelongsToAGroup',
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => {
                  form.setParentId(undefined);
                  form.setIsCopyMode(true);
                }}
                className="flex items-center space-x-1 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-medium text-primary-500 shadow-xs transition-colors hover:text-primary-600"
                title={t(
                  'chainEditor.basicInfoSection.duplicateThisTaskAndRemoveItFromTheGroup',
                )}
              >
                <Copy size={14} />
                <span>{t('chainEditor.basicInfoSection.copyOut')}</span>
              </button>
              <button
                type="button"
                onClick={() => form.setParentId(undefined)}
                className="flex items-center space-x-1 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-medium text-red-500 shadow-xs transition-colors hover:text-red-600"
                title={t(
                  'chainEditor.basicInfoSection.removeThisTaskFromTheGroup',
                )}
              >
                <Layers size={14} className="rotate-180" />
                <span>{t('chainEditor.basicInfoSection.remove')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </SettingSection>
  );
}
