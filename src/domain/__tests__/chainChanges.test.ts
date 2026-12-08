import { describe, expect, it } from 'vitest';
import { createUnitChain } from '../../test/factories';
import { changedChains } from '../chainChanges';

describe('changedChains', () => {
  it('returns the chains an update replaced or added, in order', () => {
    const kept = createUnitChain({ id: 'kept' });
    const edited = createUnitChain({ id: 'edited', currentStreak: 1 });
    const previous = [kept, edited];
    const next = [
      kept,
      { ...edited, currentStreak: 2 },
      createUnitChain({ id: 'added' }),
    ];

    expect(changedChains(previous, next).map((chain) => chain.id)).toEqual([
      'edited',
      'added',
    ]);
  });

  it('returns nothing when the update kept every chain', () => {
    const chains = [createUnitChain({ id: 'a' }), createUnitChain({ id: 'b' })];

    expect(changedChains(chains, chains.slice())).toEqual([]);
  });
});
