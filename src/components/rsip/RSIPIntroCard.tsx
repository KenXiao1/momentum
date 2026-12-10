import { type Translator } from '../../i18n';
import { Sparkles } from 'lucide-react';
import { getSplitTemplateLabel } from './rsipViewHelpers';

interface RSIPIntroCardProps {
  templateKeys: string[];
  onStartFromTemplate: (templateKey: string) => void;
  t: Translator;
}

/** Shown while the tree is empty: what this is, and a one-click start. */
export function RSIPIntroCard({
  templateKeys,
  onStartFromTemplate,
  t,
}: RSIPIntroCardProps) {
  return (
    <section
      aria-labelledby="rsip-intro-heading"
      className="bento-card mb-8 border border-emerald-200/70 dark:border-emerald-500/20"
    >
      <h2
        id="rsip-intro-heading"
        className="font-chinese text-lg font-semibold text-gray-900 dark:text-slate-100"
      >
        {t('rsip.rsipIntroCard.heading')}
      </h2>
      <ol className="mt-3 space-y-2">
        {[
          t('rsip.rsipIntroCard.stepWrite'),
          t('rsip.rsipIntroCard.stepKeep'),
          t('rsip.rsipIntroCard.stepBreak'),
        ].map((step, index) => (
          <li
            key={step}
            className="flex gap-3 font-chinese text-sm leading-relaxed text-gray-700 dark:text-slate-300"
          >
            <span
              aria-hidden="true"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200"
            >
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 font-chinese text-sm text-gray-600 dark:text-slate-400">
          <Sparkles size={14} aria-hidden="true" />
          {t('rsip.rsipIntroCard.startFromTemplate')}
        </span>
        {templateKeys.map((templateKey) => (
          <button
            key={templateKey}
            type="button"
            onClick={() => onStartFromTemplate(templateKey)}
            className="focus-ring rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-chinese text-sm text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200 dark:hover:bg-emerald-500/20"
          >
            {getSplitTemplateLabel(templateKey, t)}
          </button>
        ))}
      </div>
    </section>
  );
}
