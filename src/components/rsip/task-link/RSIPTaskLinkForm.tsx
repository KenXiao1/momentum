import type { Chain, RSIPNode, RSIPTaskLink } from '../../../types';
import {
  automationLabel,
  effectLabel,
  EFFECTS,
  eventLabel,
  EVENTS,
  type TaskLinkMode,
  type Tr,
} from './taskLinkUi';

interface RSIPTaskLinkFormProps {
  mode: TaskLinkMode;
  nodes: RSIPNode[];
  fixedChainId?: string;
  chains: Chain[];
  selectedNodeId: string;
  onSelectedNodeIdChange: (id: string) => void;
  selectedChainId: string;
  onSelectedChainIdChange: (id: string) => void;
  triggerEvent: RSIPTaskLink['triggerEvent'];
  onTriggerEventChange: (event: RSIPTaskLink['triggerEvent']) => void;
  effect: RSIPTaskLink['effect'];
  onEffectChange: (effect: RSIPTaskLink['effect']) => void;
  automation: RSIPTaskLink['automation'];
  onAutomationChange: (automation: RSIPTaskLink['automation']) => void;
  canCreate: boolean;
  onCreate: () => void;
  t: Tr;
}

const selectClass =
  'rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100';
const wordClass = 'font-chinese text-sm text-gray-700 dark:text-slate-300';

/** Builds a link as a sentence, so the rule reads the way it behaves. */
export function RSIPTaskLinkForm(props: RSIPTaskLinkFormProps) {
  const { t } = props;
  const chainLabel = (chain: Chain) =>
    `${chain.type === 'group' ? t('rsip.taskLink.rsipTaskLinkForm.group') : t('rsip.taskLink.rsipTaskLinkForm.task')}: ${chain.name}`;

  const taskSelect = props.fixedChainId ? (
    <strong className={wordClass}>
      {props.chains.find((chain) => chain.id === props.fixedChainId)?.name}
    </strong>
  ) : (
    <select
      aria-label={t('rsip.taskLink.rsipTaskLinkForm.selectTaskGroup')}
      value={props.selectedChainId}
      onChange={(event) => props.onSelectedChainIdChange(event.target.value)}
      className={selectClass}
    >
      <option value="">
        {t('rsip.taskLink.rsipTaskLinkForm.selectTaskGroup')}
      </option>
      {props.chains.map((chain) => (
        <option key={chain.id} value={chain.id}>
          {chainLabel(chain)}
        </option>
      ))}
    </select>
  );

  const policySelect = (
    <select
      aria-label={t('rsip.taskLink.rsipTaskLinkForm.selectRsipNode')}
      value={props.selectedNodeId}
      onChange={(event) => props.onSelectedNodeIdChange(event.target.value)}
      className={selectClass}
    >
      <option value="">
        {t('rsip.taskLink.rsipTaskLinkForm.selectRsipNode')}
      </option>
      {props.nodes.map((node) => (
        <option key={node.id} value={node.id}>
          {node.emoji ? `${node.emoji} ` : ''}
          {node.title}
        </option>
      ))}
    </select>
  );

  const automationSelect = (
    <select
      aria-label={t('rsip.taskLink.rsipTaskLinkForm.automation')}
      value={props.automation}
      onChange={(event) =>
        props.onAutomationChange(
          event.target.value as RSIPTaskLink['automation'],
        )
      }
      className={selectClass}
    >
      <option value="auto">{automationLabel('auto', t)}</option>
      <option value="confirm">{automationLabel('confirm', t)}</option>
    </select>
  );

  const effectSelect = (
    <select
      aria-label={t('rsip.taskLink.rsipTaskLinkForm.effect')}
      value={props.effect}
      onChange={(event) =>
        props.onEffectChange(event.target.value as RSIPTaskLink['effect'])
      }
      className={selectClass}
    >
      {EFFECTS[props.mode].map((effect) => (
        <option key={effect} value={effect}>
          {effectLabel(effect, t)}
        </option>
      ))}
    </select>
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      {props.mode === 'task_to_rsip' ? (
        <>
          <span className={wordClass}>{t('rsip.taskLink.form.whenTask')}</span>
          {taskSelect}
          <select
            aria-label={t('rsip.taskLink.rsipTaskLinkForm.event')}
            value={props.triggerEvent}
            onChange={(event) =>
              props.onTriggerEventChange(
                event.target.value as RSIPTaskLink['triggerEvent'],
              )
            }
            className={selectClass}
          >
            {EVENTS[props.mode].map((event) => (
              <option key={event} value={event}>
                {eventLabel(event, t)}
              </option>
            ))}
          </select>
          <span className={wordClass}>{t('rsip.taskLink.form.then')}</span>
          {automationSelect}
          <span className={wordClass}>
            {t('rsip.taskLink.form.markPolicy')}
          </span>
          {policySelect}
          <span className={wordClass}>{t('rsip.taskLink.form.as')}</span>
          {effectSelect}
        </>
      ) : (
        <>
          <span className={wordClass}>
            {t('rsip.taskLink.form.whenPolicy')}
          </span>
          {policySelect}
          <span className={wordClass}>
            {t('rsip.taskLink.form.isKeptThen')}
          </span>
          {automationSelect}
          {effectSelect}
          <span className={wordClass}>{t('rsip.taskLink.form.task')}</span>
          {taskSelect}
        </>
      )}
      <button
        type="button"
        disabled={!props.canCreate}
        onClick={props.onCreate}
        className={`ml-auto rounded-xl px-3 py-2 text-sm font-medium transition ${props.canCreate ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'cursor-not-allowed bg-gray-200 text-gray-500 dark:bg-slate-700 dark:text-slate-500'}`}
      >
        {t('rsip.taskLink.rsipTaskLinkForm.addLink')}
      </button>
    </div>
  );
}
