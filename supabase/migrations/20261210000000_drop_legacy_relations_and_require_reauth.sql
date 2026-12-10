-- Security hardening for existing installations.
--
-- 1. Legacy relations outside row-level security. Installations that ran the
--    historical migrations can still hold `import_sessions_backup`, a one-time
--    copy of every user's import sessions taken by 20250906000000, and the
--    `mv_user_chain_stats` materialized view from the optional 20250122000000
--    performance script, which aggregates every user's chains. Neither has RLS
--    (a materialized view cannot have it), Supabase's default privileges let
--    anon and authenticated read new public relations, and no application code
--    reads either one. Both are dropped with the view's two refresh helpers.
--    The controlled baseline never created them, so IF EXISTS makes this a
--    no-op there. No CASCADE: an unexpected dependent object stops the
--    migration instead of being removed with it.
--
-- 2. delete_my_account() now requires a sign-in within the last 10 minutes.
--    GoTrue's `amr` claim records when this session last authenticated with
--    each method. Unlike `iat`, a token refresh does not advance it, so an
--    unattended device with a long-lived session cannot pass. The client signs
--    in again with the current password just before calling, which starts a
--    new session and satisfies the check. The arguments are unchanged (none).
BEGIN;

DROP TABLE IF EXISTS public.import_sessions_backup;
DROP MATERIALIZED VIEW IF EXISTS public.mv_user_chain_stats;
DROP FUNCTION IF EXISTS public.refresh_user_chain_stats();
DROP FUNCTION IF EXISTS public.schedule_stats_refresh();

CREATE OR REPLACE FUNCTION public.delete_my_account()
RETURNS void LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  caller uuid := auth.uid();
  methods jsonb := auth.jwt() -> 'amr';
  signed_in_at double precision;
BEGIN
  IF caller IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '42501';
  END IF;

  IF jsonb_typeof(methods) = 'array' THEN
    SELECT max((method ->> 'timestamp')::double precision) INTO signed_in_at
    FROM jsonb_array_elements(methods) AS method
    WHERE jsonb_typeof(method -> 'timestamp') = 'number';
  END IF;
  IF signed_in_at IS NULL OR signed_in_at < extract(EPOCH FROM now()) - 600 THEN
    RAISE EXCEPTION 'Recent sign-in required'
      USING ERRCODE = '42501', HINT = 'reauthentication_required';
  END IF;

  DELETE FROM auth.users WHERE id = caller;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Account not found' USING ERRCODE = 'P0002';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_my_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_my_account() TO authenticated;

COMMIT;
