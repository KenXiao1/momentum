import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { createTestStorage, createUnitChain } from '../../../test/factories';
import { useSafeSaveChains } from '../useSafeSaveChains';

const DELETED_AT = new Date('2026-02-01T10:00:00.000Z');

function failingSaves(errors: Error[]) {
  const storage = createTestStorage();
  const upsert = storage.upsertChains;
  const upsertChains = vi.fn(async (chains) => {
    const error = errors.shift();
    if (error) throw error;
    await upsert(chains);
  });
  return { storage: { ...storage, upsertChains }, upsertChains };
}

async function savedIds(
  storage: ReturnType<typeof createTestStorage>,
): Promise<string[]> {
  return (await storage.getChains()).map((chain) => chain.id).sort();
}

describe('useSafeSaveChains', () => {
  it('upserts the given chains and never deletes chains it was not given', async () => {
    const storage = createTestStorage();
    await storage.saveChains([
      createUnitChain({ id: 'not-in-memory', name: 'Stored elsewhere' }),
      createUnitChain({ id: 'edited', name: 'Before' }),
      createUnitChain({ id: 'binned', deletedAt: DELETED_AT }),
    ]);
    const { result } = renderHook(() => useSafeSaveChains(storage));

    // An incomplete in-memory list (e.g. stale state) must not delete rows.
    await result.current([
      createUnitChain({ id: 'edited', name: 'After' }),
      createUnitChain({ id: 'created' }),
    ]);

    expect(await savedIds(storage)).toEqual([
      'binned',
      'created',
      'edited',
      'not-in-memory',
    ]);
    const byId = new Map(
      (await storage.getChains()).map((chain) => [chain.id, chain]),
    );
    expect(byId.get('edited')?.name).toBe('After');
    expect(byId.get('not-in-memory')?.name).toBe('Stored elsewhere');
    const binned = (await storage.getDeletedChains())[0];
    expect(binned.deletedAt).toEqual(DELETED_AT);
  });

  it('rejects on the first failure; retries belong to the storage layer', async () => {
    const { storage, upsertChains } = failingSaves([
      new Error('temporary network issue'),
    ]);
    const { result } = renderHook(() => useSafeSaveChains(storage));

    await expect(
      result.current([createUnitChain({ id: 'chain' })]),
    ).rejects.toThrow('temporary network issue');
    expect(upsertChains).toHaveBeenCalledTimes(1);
    expect(await savedIds(storage)).toEqual([]);
  });

  it('does not write when no chain changed', async () => {
    const { storage, upsertChains } = failingSaves([]);
    const { result } = renderHook(() => useSafeSaveChains(storage));

    await result.current([]);

    expect(upsertChains).not.toHaveBeenCalled();
  });
});
