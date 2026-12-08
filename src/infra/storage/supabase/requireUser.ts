import type { User } from '@supabase/supabase-js';
import type { SupabaseStorageContext } from './types';

/**
 * The signed-in user for a write. A write without a user must fail rather than
 * return: callers would otherwise report data as saved that never reached the
 * database (reads may still treat a missing user as "no rows").
 */
export async function requireUser(ctx: SupabaseStorageContext): Promise<User> {
  const user = await ctx.getCurrentUser();
  if (!user) throw new Error('Authentication required to save data.');
  return user;
}
