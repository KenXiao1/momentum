import { type Translator } from '../../../i18n';
import type { RSIPTaskLink } from '../../../types';

export type TaskLinkMode = 'task_to_rsip' | 'rsip_to_task';
export type Tr = Translator;

export const EVENTS: Record<TaskLinkMode, RSIPTaskLink['triggerEvent'][]> = {
  task_to_rsip: ['task_completed', 'task_interrupted', 'group_cycle_completed'],
  rsip_to_task: ['rsip_mark_executed'],
};
export const EFFECTS: Record<TaskLinkMode, RSIPTaskLink['effect'][]> = {
  task_to_rsip: ['mark_rsip_executed', 'mark_rsip_violated'],
  rsip_to_task: ['prompt_start_chain', 'prompt_schedule_chain'],
};

/** What happens to the task, worded to complete "When the task …". */
export function eventLabel(event: RSIPTaskLink['triggerEvent'], t: Tr) {
  if (event === 'task_completed') return t('rsip.taskLink.words.completed');
  if (event === 'task_interrupted') return t('rsip.taskLink.words.interrupted');
  if (event === 'group_cycle_completed')
    return t('rsip.taskLink.words.cycleCompleted');
  return t('rsip.taskLink.words.policyKept');
}

/** The outcome, worded to complete "mark the policy as …" or "… the task". */
export function effectLabel(effect: RSIPTaskLink['effect'], t: Tr) {
  if (effect === 'mark_rsip_executed') return t('rsip.taskLink.words.kept');
  if (effect === 'mark_rsip_violated') return t('rsip.taskLink.words.broken');
  if (effect === 'prompt_start_chain') return t('rsip.taskLink.words.start');
  return t('rsip.taskLink.words.schedule');
}

export function automationLabel(automation: RSIPTaskLink['automation'], t: Tr) {
  return automation === 'auto'
    ? t('rsip.taskLink.words.automatically')
    : t('rsip.taskLink.words.afterAsking');
}

/** One link as a sentence a person can check at a glance. */
export function describeLink(
  link: RSIPTaskLink,
  names: { policy: string; task: string },
  t: Tr,
): string {
  const event = eventLabel(link.triggerEvent, t);
  const effect = effectLabel(link.effect, t);
  const automation = automationLabel(link.automation, t);
  const { policy, task } = names;
  return link.effect === 'mark_rsip_executed' ||
    link.effect === 'mark_rsip_violated'
    ? t('rsip.taskLink.sentence.taskToPolicy', {
        policy,
        task,
        event,
        effect,
        automation,
      })
    : t('rsip.taskLink.sentence.policyToTask', {
        policy,
        task,
        effect,
        automation,
      });
}
