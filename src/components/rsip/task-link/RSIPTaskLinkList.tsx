import type { RSIPTaskLink } from '../../../types';
import { Switch } from '../../Switch';
import { describeLink, type Tr } from './taskLinkUi';

export function RSIPTaskLinkList(props: {
  links: RSIPTaskLink[];
  nodeTitleById: Map<string, string>;
  chainLabelById: Map<string, string>;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  t: Tr;
}) {
  const { t } = props;
  if (props.links.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-gray-300 p-4 text-sm text-gray-600 dark:border-slate-700 dark:text-slate-400">
        {t('rsip.taskLink.rsipTaskLinkList.noIntegrationLinksYet')}
      </p>
    );
  }
  return (
    <ul className="space-y-2">
      {props.links.map((link) => {
        const sentence = describeLink(
          link,
          {
            policy:
              props.nodeTitleById.get(link.rsipNodeId) ??
              t('rsip.taskLink.rsipTaskLinkList.missingPolicy'),
            task:
              props.chainLabelById.get(link.chainId) ??
              t('rsip.taskLink.rsipTaskLinkList.missingTask'),
          },
          t,
        );
        return (
          <li
            key={link.id}
            className={`flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 ${link.isActive ? '' : 'opacity-60'}`}
          >
            <p className="font-chinese">{sentence}</p>
            <div className="flex shrink-0 items-center gap-2">
              <Switch
                checked={link.isActive}
                onCheckedChange={() => props.onToggle(link.id)}
                aria-label={t('rsip.taskLink.rsipTaskLinkList.toggle', {
                  sentence,
                })}
              />
              <button
                type="button"
                onClick={() => props.onDelete(link.id)}
                className="rounded-lg bg-red-500/20 px-3 py-1.5 text-xs text-red-700 transition hover:bg-red-500/30 dark:text-red-300"
              >
                {t('deletedChainCard.delete')}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
