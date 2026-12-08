import type { ScheduledSession } from '../../../types';
import type { Database } from '../../../lib/database.types';
import type { SupabaseStorageContext } from './types';
import { mapScheduledSessionRow } from './sessionMapper';
import { requireUser } from './requireUser';

type ScheduledSessionInsert =
  Database['public']['Tables']['scheduled_sessions']['Insert'];

function isMissingUniqueConstraint(error: {
  code?: string;
  message?: string;
}): boolean {
  return (
    error.code === '42P10' ||
    error.message?.includes('no unique or exclusion constraint matching') ===
      true
  );
}

function toInsert(
  session: ScheduledSession,
  userId: string,
): ScheduledSessionInsert {
  return {
    chain_id: session.chainId,
    scheduled_at: session.scheduledAt.toISOString(),
    expires_at: session.expiresAt.toISOString(),
    auxiliary_signal: session.auxiliarySignal,
    user_id: userId,
  };
}

export async function getScheduledSessions(
  ctx: SupabaseStorageContext,
): Promise<ScheduledSession[]> {
  const user = await ctx.getCurrentUser();
  if (!user) return [];
  const { data, error } = await ctx
    .getClient()
    .from('scheduled_sessions')
    .select('chain_id, scheduled_at, expires_at, auxiliary_signal')
    .eq('user_id', user.id)
    .order('scheduled_at', { ascending: false });
  // A failed read must not look like "nothing scheduled": app state would
  // silently lose the pending schedules and their expiry checks.
  if (error) {
    throw new Error(`Failed to fetch scheduled sessions: ${error.message}`);
  }
  return data.map(mapScheduledSessionRow);
}

function throwIfError(error: { message: string } | null, action: string): void {
  if (error) throw new Error(`Failed to ${action}: ${error.message}`);
}

export async function saveScheduledSessions(
  ctx: SupabaseStorageContext,
  sessions: ScheduledSession[],
): Promise<void> {
  const user = await requireUser(ctx);
  const client = ctx.getClient();
  if (sessions.length === 0) {
    const { error } = await client
      .from('scheduled_sessions')
      .delete()
      .eq('user_id', user.id);
    throwIfError(error, 'clear scheduled sessions');
    return;
  }

  const { data: existingRows, error: readError } = await client
    .from('scheduled_sessions')
    .select('chain_id')
    .eq('user_id', user.id);
  throwIfError(readError, 'read scheduled sessions');
  const desiredIds = new Set(sessions.map((session) => session.chainId));
  const idsToDelete = (existingRows ?? [])
    .map((row: { chain_id: string }) => row.chain_id)
    .filter((chainId) => !desiredIds.has(chainId));
  if (idsToDelete.length > 0) {
    const { error } = await client
      .from('scheduled_sessions')
      .delete()
      .eq('user_id', user.id)
      .in('chain_id', idsToDelete);
    throwIfError(error, 'delete scheduled sessions');
  }

  const payload = sessions.map((session) => toInsert(session, user.id));
  const { error } = await client
    .from('scheduled_sessions')
    .upsert(payload, { onConflict: 'user_id,chain_id' });
  if (!error) return;
  if (!isMissingUniqueConstraint(error))
    throwIfError(error, 'save scheduled sessions');

  // Databases without the (user_id, chain_id) unique index cannot upsert.
  const { error: deleteError } = await client
    .from('scheduled_sessions')
    .delete()
    .eq('user_id', user.id);
  throwIfError(deleteError, 'replace scheduled sessions');
  const { error: insertError } = await client
    .from('scheduled_sessions')
    .insert(payload);
  throwIfError(insertError, 'replace scheduled sessions');
}

export async function setScheduledSession(
  ctx: SupabaseStorageContext,
  session: ScheduledSession,
): Promise<void> {
  const user = await requireUser(ctx);
  const client = ctx.getClient();
  const payload = [toInsert(session, user.id)];
  const { error } = await client
    .from('scheduled_sessions')
    .upsert(payload, { onConflict: 'user_id,chain_id' });
  if (!error) return;
  if (!isMissingUniqueConstraint(error))
    throwIfError(error, 'save scheduled session');

  // Databases without the (user_id, chain_id) unique index cannot upsert.
  const { error: deleteError } = await client
    .from('scheduled_sessions')
    .delete()
    .eq('user_id', user.id)
    .eq('chain_id', session.chainId);
  throwIfError(deleteError, 'replace scheduled session');
  const { error: insertError } = await client
    .from('scheduled_sessions')
    .insert(payload);
  throwIfError(insertError, 'replace scheduled session');
}

export async function removeScheduledSession(
  ctx: SupabaseStorageContext,
  chainId: string,
): Promise<void> {
  const user = await requireUser(ctx);
  const { error } = await ctx
    .getClient()
    .from('scheduled_sessions')
    .delete()
    .eq('user_id', user.id)
    .eq('chain_id', chainId);
  throwIfError(error, 'remove scheduled session');
}
