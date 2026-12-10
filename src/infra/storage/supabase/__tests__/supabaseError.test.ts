import { describe, expect, it } from 'vitest';
import { isWriteConflictError } from '../supabaseError';

describe('isWriteConflictError', () => {
  it('recognizes the current and the pre-migration conflict codes', () => {
    expect(isWriteConflictError({ code: 'PT409', message: 'stale' })).toBe(
      true,
    );
    expect(isWriteConflictError({ code: '40001', message: 'stale' })).toBe(
      true,
    );
  });

  it('rejects other errors and non-errors', () => {
    expect(isWriteConflictError({ code: '23505' })).toBe(false);
    expect(isWriteConflictError({ message: 'no code' })).toBe(false);
    expect(isWriteConflictError(null)).toBe(false);
  });
});
