import { Plus, Users } from 'lucide-react';
import { UnitCard } from './UnitCard';
import type { GroupViewViewProps } from './types';
import { Button } from '../Button';

type Props = Pick<
  GroupViewViewProps,
  | 'group'
  | 'nextUnit'
  | 't'
  | 'language'
  | 'onAddUnit'
  | 'getScheduledSession'
  | 'onStartChain'
  | 'onScheduleChain'
  | 'onEditChain'
  | 'onDeleteChain'
  | 'onReorderUnit'
  | 'handleOpenRepeatModal'
  | 'onViewDetail'
>;

export function GroupUnitList(props: Props) {
  return (
    <div className="space-y-4">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-ink">
          {props.t('groupView.groupUnitList.units')}
        </h2>
        {props.nextUnit && (
          <p className="text-sm text-muted">
            {props.t('groupView.groupUnitList.nextUp')}
            <span className="font-semibold text-primary-500">
              {props.nextUnit.name}
            </span>
          </p>
        )}
      </div>
      {props.group.children.length === 0 ? (
        <div className="py-16 text-center text-muted">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-surface-subtle">
            <Users size={32} className="text-gray-400" />
          </div>
          <p className="mb-4 text-lg">
            {props.t('groupView.groupUnitList.thisGroupHasNoUnitsYet')}
          </p>
          <Button size="lg" onClick={props.onAddUnit} className="mx-auto">
            <Plus size={16} />
            <span>{props.t('groupView.groupUnitList.addYourFirstUnit')}</span>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {props.group.children.map((unit, index) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              index={index}
              group={props.group}
              scheduledSession={props.getScheduledSession(unit.id)}
              nextUnit={props.nextUnit || undefined}
              language={props.language}
              t={props.t}
              onStartChain={props.onStartChain}
              onScheduleChain={props.onScheduleChain}
              onEditChain={props.onEditChain}
              onDeleteChain={props.onDeleteChain}
              onReorderUnit={props.onReorderUnit}
              onOpenRepeatModal={props.handleOpenRepeatModal}
              onViewDetail={props.onViewDetail}
            />
          ))}
        </div>
      )}
    </div>
  );
}
