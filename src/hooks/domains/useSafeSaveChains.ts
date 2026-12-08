/**
 * @module useSafeSaveChains
 * @description Saves the chains an action changed.
 *
 * Upsert-only: chains that are not passed are never deleted. Pass
 * `changedChains(previous, next)` rather than the whole list, so a stale
 * in-memory list cannot overwrite edits made on another device.
 *
 * Retries live in the storage layer (Supabase writes go through
 * `retryWithAuth`); a failure propagates to the UI entry point, which logs and
 * reports it once.
 */
import { useCallback } from 'react';
import type { Chain } from '../../types';
import type { MomentumStorage } from '../../storage/MomentumStorage';
import { upsertChains } from '../../services/chainOperations';

export function useSafeSaveChains(storage: MomentumStorage) {
  return useCallback(
    async function safelySaveChains(changed: Chain[]): Promise<void> {
      if (changed.length === 0) return;
      await upsertChains(storage, changed);
    },
    [storage],
  );
}
