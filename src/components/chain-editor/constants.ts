import { translate } from '../../i18n/translate';
import type { LucideIcon } from 'lucide-react';
import {
  Bell,
  BookOpen,
  Code,
  Coffee,
  Clock,
  Dumbbell,
  Headphones,
  Target,
} from 'lucide-react';

type PresetLanguage = 'en' | 'zh';

interface PresetTemplate {
  icon: LucideIcon;
  value: string;
  /**
   * Translated when called rather than when this module loads: the UI text
   * catalog loads after the module graph (see i18n/catalog.ts).
   */
  label: (language: PresetLanguage) => string;
  color: string;
}

export const CUSTOM_TRIGGER_VALUE = '自定义触发器';
export const CUSTOM_AUXILIARY_SIGNAL_VALUE = '自定义信号';

export const TRIGGER_TEMPLATES: PresetTemplate[] = [
  {
    icon: Headphones,
    value: '戴上降噪耳机',
    label: (language) =>
      translate(language, 'chainEditor.presets.trigger.headphones'),
    color: 'text-primary-500',
  },
  {
    icon: Code,
    value: '打开编程软件',
    label: (language) => translate(language, 'chainEditor.presets.trigger.ide'),
    color: 'text-green-500',
  },
  {
    icon: BookOpen,
    value: '坐到书房书桌前',
    label: (language) =>
      translate(language, 'chainEditor.presets.trigger.desk'),
    color: 'text-blue-500',
  },
  {
    icon: Dumbbell,
    value: '换上运动服',
    label: (language) =>
      translate(language, 'chainEditor.presets.trigger.workoutClothes'),
    color: 'text-red-500',
  },
  {
    icon: Coffee,
    value: '准备一杯咖啡',
    label: (language) =>
      translate(language, 'chainEditor.presets.trigger.coffee'),
    color: 'text-yellow-500',
  },
  {
    icon: Target,
    value: CUSTOM_TRIGGER_VALUE,
    label: (language) =>
      translate(language, 'chainEditor.presets.trigger.custom'),
    color: 'text-gray-500',
  },
];

export const AUXILIARY_SIGNAL_TEMPLATES: PresetTemplate[] = [
  {
    icon: Target,
    value: '打响指',
    label: (language) =>
      translate(language, 'chainEditor.presets.signal.snapFingers'),
    color: 'text-primary-500',
  },
  {
    icon: Clock,
    value: '设置手机闹钟',
    label: (language) =>
      translate(language, 'chainEditor.presets.signal.phoneAlarm'),
    color: 'text-green-500',
  },
  {
    icon: Bell,
    value: '按桌上的铃铛',
    label: (language) =>
      translate(language, 'chainEditor.presets.signal.deskBell'),
    color: 'text-blue-500',
  },
  {
    icon: Coffee,
    value: '说"开始预约"',
    label: (language) =>
      translate(language, 'chainEditor.presets.signal.startBooking'),
    color: 'text-yellow-500',
  },
  {
    icon: Target,
    value: CUSTOM_AUXILIARY_SIGNAL_VALUE,
    label: (language) =>
      translate(language, 'chainEditor.presets.signal.custom'),
    color: 'text-gray-500',
  },
];

export const AUXILIARY_DURATION_PRESETS = [5, 10, 15, 20, 30, 45];
export const DURATION_PRESETS = [25, 30, 45, 60, 90, 120];

export const getTriggerLabel = (
  value: string,
  language: PresetLanguage,
): string => {
  const special: Partial<Record<string, (language: PresetLanguage) => string>> =
    {
      任务群容器: (language) =>
        translate(language, 'chainEditor.presets.trigger.taskGroupContainer'),
      开始第一个子任务: (language) =>
        translate(language, 'chainEditor.presets.trigger.firstSubtask'),
    };
  const label =
    special[value] ??
    TRIGGER_TEMPLATES.find((template) => template.value === value)?.label;
  return label ? label(language) : value;
};

export const getAuxiliarySignalLabel = (
  value: string,
  language: PresetLanguage,
): string => {
  const label = AUXILIARY_SIGNAL_TEMPLATES.find(
    (template) => template.value === value,
  )?.label;
  return label ? label(language) : value;
};
