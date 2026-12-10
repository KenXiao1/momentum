import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { RSIPLibraryEntry } from '../../../../types';
import { buildImportRows } from '../operationRows';
import { saveRSIPPolicyLibrary } from '../rsipCollections';
import { upsertRSIPLibraryEntry } from '../rsipIntents';
import { mapRSIPLibraryEntryRow } from '../rsipMapper';
import {
  createMockContext,
  createSupabaseError,
  TEST_USER_ID,
} from './testHelpers';

const entry: RSIPLibraryEntry = {
  id: '6f1c2a3e-0000-4000-8000-000000000001',
  title: 'No phone in bed',
  rule: 'Phone stays in the kitchen',
  cumulativeExecutionDays: 4,
  internalizationProgress: 6.67,
  lastActiveAt: new Date('2026-12-10T08:00:00.000Z'),
  timesUsed: 1,
  originalParentId: '6f1c2a3e-0000-4000-8000-0000000000aa',
  originalParentTitle: 'Sleep early',
};

const missingParentColumn = createSupabaseError(
  'PGRST204',
  "Could not find the 'original_parent_id' column of 'rsip_policy_library' in the schema cache",
);

function upsertContext(
  errors: (ReturnType<typeof createSupabaseError> | null)[],
) {
  const ctx = createMockContext();
  const upsert = vi.fn();
  for (const error of errors) upsert.mockResolvedValueOnce({ error });
  upsert.mockResolvedValue({ error: null });
  ctx.mockClient.from = vi.fn().mockReturnValue({ upsert });
  return { ctx, upsert };
}

function commitContext(
  rpcErrors: ({ code: string; message: string } | null)[],
) {
  const ctx = createMockContext();
  ctx.mockClient.from.mockImplementation(() => ({
    select: () => ({
      eq: () => ({
        order: () => ({
          range: () => Promise.resolve({ data: [], error: null }),
        }),
      }),
    }),
  }));
  const queue = [...rpcErrors];
  ctx.mockClient.rpc.mockImplementation(
    async (_name: string, args: { p_operation_id: string }) => {
      const error = queue.shift() ?? null;
      return error
        ? { data: null, error }
        : { data: { success: true, operation_id: args.p_operation_id }, error };
    },
  );
  return ctx;
}

function committedRows(
  ctx: ReturnType<typeof createMockContext>,
  call: number,
): Record<string, unknown>[] {
  const args = ctx.mockClient.rpc.mock.calls[call][1] as {
    p_changes: { after: Record<string, unknown>[] }[];
  };
  return args.p_changes[0].after;
}

describe('RSIP library original parent in Supabase', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('maps the original-parent columns and reads NULL as absent', () => {
    const row = {
      id: entry.id,
      title: entry.title,
      rule: entry.rule,
      last_active_at: '2026-12-10T08:00:00.000Z',
    };

    expect(
      mapRSIPLibraryEntryRow({
        ...row,
        original_parent_id: entry.originalParentId,
        original_parent_title: 'Sleep early',
      }),
    ).toMatchObject({
      originalParentId: entry.originalParentId,
      originalParentTitle: 'Sleep early',
    });
    const legacy = mapRSIPLibraryEntryRow({
      ...row,
      original_parent_id: null,
      original_parent_title: null,
    });
    expect(legacy.originalParentId).toBeUndefined();
    expect(legacy.originalParentTitle).toBeUndefined();
  });

  it('upserts the original parent, and clears it for a top-level policy', async () => {
    const { ctx, upsert } = upsertContext([]);

    await upsertRSIPLibraryEntry(ctx, entry);
    await upsertRSIPLibraryEntry(ctx, {
      ...entry,
      originalParentId: undefined,
      originalParentTitle: undefined,
    });

    expect(upsert).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        original_parent_id: entry.originalParentId,
        original_parent_title: 'Sleep early',
        user_id: TEST_USER_ID,
      }),
      { onConflict: 'user_id,id' },
    );
    expect(upsert).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        original_parent_id: null,
        original_parent_title: null,
      }),
      { onConflict: 'user_id,id' },
    );
  });

  it('upserts without the columns while their migration is pending, then stops sending them', async () => {
    const { ctx, upsert } = upsertContext([missingParentColumn]);

    await upsertRSIPLibraryEntry(ctx, entry);
    await upsertRSIPLibraryEntry(ctx, { ...entry, timesUsed: 2 });

    expect(upsert).toHaveBeenCalledTimes(3);
    expect(upsert.mock.calls[0][0]).toHaveProperty('original_parent_id');
    for (const call of upsert.mock.calls.slice(1)) {
      expect(call[0]).not.toHaveProperty('original_parent_id');
      expect(call[0]).not.toHaveProperty('original_parent_title');
      expect(call[0]).toMatchObject({ id: entry.id, title: entry.title });
    }
    expect(ctx.markSchemaCapabilityMissing).toHaveBeenCalledWith(
      'rsip_policy_library',
      'original_parent_id',
    );
  });

  it('keeps skipping a library table that does not exist, without a retry', async () => {
    const { ctx, upsert } = upsertContext([
      createSupabaseError(
        '42P01',
        'relation "public.rsip_policy_library" does not exist',
      ),
    ]);

    await expect(upsertRSIPLibraryEntry(ctx, entry)).resolves.toBeUndefined();

    expect(upsert).toHaveBeenCalledTimes(1);
    expect(ctx.markSchemaCapabilityMissing).not.toHaveBeenCalled();
  });

  it('surfaces other upsert failures', async () => {
    const { ctx } = upsertContext([
      createSupabaseError('23514', 'violates check constraint'),
    ]);

    await expect(upsertRSIPLibraryEntry(ctx, entry)).rejects.toThrow(
      'Failed to upsert RSIP library entry: violates check constraint',
    );
  });

  it('replaces the collection with the original parent in one operation', async () => {
    const ctx = commitContext([]);

    await saveRSIPPolicyLibrary(ctx, [entry]);

    expect(ctx.mockClient.rpc).toHaveBeenCalledTimes(1);
    expect(committedRows(ctx, 0)).toEqual([
      expect.objectContaining({
        id: entry.id,
        original_parent_id: entry.originalParentId,
        original_parent_title: 'Sleep early',
      }),
    ]);
  });

  it('repeats a collection save without the columns when the database lacks them', async () => {
    const ctx = commitContext([
      { code: '22023', message: 'Unknown collection field' },
    ]);

    await saveRSIPPolicyLibrary(ctx, [entry]);

    expect(ctx.mockClient.rpc).toHaveBeenCalledTimes(2);
    expect(committedRows(ctx, 0)[0]).toHaveProperty('original_parent_id');
    expect(committedRows(ctx, 1)[0]).not.toHaveProperty('original_parent_id');
    expect(committedRows(ctx, 1)[0]).not.toHaveProperty(
      'original_parent_title',
    );
    expect(ctx.markSchemaCapabilityMissing).toHaveBeenCalledWith(
      'rsip_policy_library',
      'original_parent_title',
    );
  });

  it('does not retry a collection save that failed for another reason', async () => {
    const ctx = commitContext([
      { code: '40001', message: 'Collection changed: rsip_policy_library' },
    ]);

    await expect(saveRSIPPolicyLibrary(ctx, [entry])).rejects.toThrow(
      'Collection changed',
    );
    expect(ctx.mockClient.rpc).toHaveBeenCalledTimes(1);
    expect(ctx.markSchemaCapabilityMissing).not.toHaveBeenCalled();
  });

  it('imports library rows without the columns, so imports work before the migration', () => {
    const rows = buildImportRows(
      { chains: [], rsipPolicyLibrary: [entry] },
      TEST_USER_ID,
    );

    expect(rows.rsip_policy_library).toEqual([
      expect.objectContaining({ id: entry.id, user_id: TEST_USER_ID }),
    ]);
    expect(rows.rsip_policy_library[0]).not.toHaveProperty(
      'original_parent_id',
    );
  });
});
