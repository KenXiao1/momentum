type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

function getStringField(obj: UnknownRecord, key: string): string | undefined {
  const value = obj[key];
  return typeof value === 'string' && value.trim() ? value : undefined;
}

export function getSupabaseErrorCode(error: unknown): string | undefined {
  if (!isRecord(error)) return undefined;
  return getStringField(error, 'code');
}

export function formatSupabaseError(error: unknown, fallback: string): string {
  if (!isRecord(error)) return fallback;

  const code = getStringField(error, 'code');
  const message = getStringField(error, 'message') ?? fallback;
  const details = getStringField(error, 'details');
  const hint = getStringField(error, 'hint');

  const parts: string[] = [];
  if (code) parts.push(`code=${code}`);
  if (message) parts.push(message);
  if (details) parts.push(`details=${details}`);
  if (hint) parts.push(`hint=${hint}`);

  return parts.length > 0 ? parts.join(' | ') : fallback;
}

// PT409 since 20261210020000; 40001 from databases with that migration pending.
const WRITE_CONFLICT_CODES = new Set(['PT409', '40001']);

/** A compare-and-swap write lost to a newer revision written elsewhere. */
export function isWriteConflictError(error: unknown): boolean {
  const code = getSupabaseErrorCode(error);
  return code !== undefined && WRITE_CONFLICT_CODES.has(code);
}
