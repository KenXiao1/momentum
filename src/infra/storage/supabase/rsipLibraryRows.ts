import type { RSIPLibraryEntry } from '../../../types';
import {
  hasKnownMissingCapabilities,
  isMissingSchemaCapabilityError,
  markCapabilitiesAvailable,
  markCapabilitiesMissing,
} from './schemaCapabilities';
import { formatSupabaseError } from './supabaseError';
import type { SupabaseStorageContext } from './types';

export const RSIP_LIBRARY_TABLE = 'rsip_policy_library';

/** Added by 20261210010000_add_rsip_library_original_parent.sql. */
const ORIGINAL_PARENT_COLUMNS = [
  'original_parent_id',
  'original_parent_title',
] as const;

export function buildRSIPLibraryRow(
  entry: RSIPLibraryEntry,
  userId: string,
  withOriginalParent: boolean,
): Record<string, unknown> {
  const row: Record<string, unknown> = {
    id: entry.id,
    user_id: userId,
    title: entry.title,
    rule: entry.rule,
    type: entry.type ?? null,
    emoji: entry.emoji ?? null,
    cumulative_execution_days: entry.cumulativeExecutionDays,
    internalization_progress: entry.internalizationProgress,
    last_active_at: entry.lastActiveAt.toISOString(),
    times_used: entry.timesUsed,
    use_timer: entry.useTimer ?? false,
    timer_minutes: entry.timerMinutes ?? null,
    is_passive: entry.isPassive ?? false,
  };
  if (!withOriginalParent) return row;
  return {
    ...row,
    original_parent_id: entry.originalParentId ?? null,
    original_parent_title: entry.originalParentTitle ?? null,
  };
}

function isMissingOriginalParentError(error: unknown): boolean {
  const message = formatSupabaseError(error, '').toLowerCase();
  // commit_storage_operation names no column when the table lacks one.
  if (message.includes('unknown collection field')) return true;
  return (
    isMissingSchemaCapabilityError(error) &&
    ORIGINAL_PARENT_COLUMNS.some((column) => message.includes(column))
  );
}

/**
 * Writes library rows with the original-parent columns unless this database
 * is known to lack them. A write that fails because they are missing (the
 * migration is pending) is repeated once without them; entries then lose
 * their original parent and restore to the top level by default.
 */
export async function writeWithOriginalParentFallback<T>(
  ctx: SupabaseStorageContext,
  write: (withOriginalParent: boolean) => Promise<T>,
): Promise<T> {
  if (
    hasKnownMissingCapabilities(
      ctx,
      RSIP_LIBRARY_TABLE,
      ORIGINAL_PARENT_COLUMNS,
    )
  ) {
    return write(false);
  }
  try {
    const result = await write(true);
    markCapabilitiesAvailable(ctx, RSIP_LIBRARY_TABLE, ORIGINAL_PARENT_COLUMNS);
    return result;
  } catch (error) {
    if (!isMissingOriginalParentError(error)) throw error;
    markCapabilitiesMissing(ctx, RSIP_LIBRARY_TABLE, ORIGINAL_PARENT_COLUMNS);
    return write(false);
  }
}
