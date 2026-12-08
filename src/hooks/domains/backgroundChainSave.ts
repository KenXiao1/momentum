import type { Dispatch, SetStateAction } from 'react';
import type { AppState, Chain } from '../../types';
import type { MomentumStorage } from '../../storage/MomentumStorage';
import type { SafelySaveChains } from './useChainsDomain';
import { changedChains } from '../../domain/chainChanges';
import { logger } from '../../utils/logger';
import { toast } from '../../utils/toast';
import { toError } from '../../utils/errorMessage';

/**
 * Saves chains that an optimistic update already shows. If the save fails, the
 * user is told and the chains are reloaded from storage: the screen then stops
 * showing a change that was never saved, and later writes (a session
 * completion compares chains with the database) start from what is stored.
 */
export function saveChainsInBackground(params: {
  storage: MomentumStorage;
  safelySaveChains: SafelySaveChains;
  setState: Dispatch<SetStateAction<AppState>>;
  previous: readonly Chain[];
  next: readonly Chain[];
  chainId: string;
  logScope: string;
  logMessage: string;
  failureMessage: string;
}): void {
  const { storage, setState, chainId, logScope } = params;
  params
    .safelySaveChains(changedChains(params.previous, params.next))
    .catch(async (error) => {
      logger.error(logScope, params.logMessage, { chainId }, toError(error));
      toast.error(params.failureMessage);
      try {
        const chains = await storage.getActiveChains();
        setState((prev) => ({ ...prev, chains }));
      } catch (reloadError) {
        logger.error(
          logScope,
          'Failed to reload chains after a failed save',
          { chainId },
          toError(reloadError),
        );
      }
    });
}
