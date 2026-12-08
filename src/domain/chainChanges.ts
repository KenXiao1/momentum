import type { Chain } from '../types';

/**
 * The chains of `next` that an update created or changed. Updates build new
 * lists with `map`/spread and keep unchanged chains by reference, so a chain is
 * changed exactly when `previous` does not hold the same object. Saving only
 * these keeps a device with stale data from overwriting chains it never
 * touched (streaks and counts changed on another device).
 */
export function changedChains(
  previous: readonly Chain[],
  next: readonly Chain[],
): Chain[] {
  const unchanged = new Set(previous);
  return next.filter((chain) => !unchanged.has(chain));
}
