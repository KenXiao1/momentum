-- RSIP policy library: remember where an archived policy sat in the tree.
--
-- rsip_policy_library gains two nullable columns. original_parent_id is the
-- node's parent_id when it was last archived; original_parent_title is that
-- parent's title then, kept for display once the parent is gone. NULL means
-- a top-level policy, or an entry archived before this migration. There is
-- deliberately no foreign key: the parent can be deleted later, and the
-- client restores to the top level when the node no longer exists.
-- commit_storage_operation would also refuse to delete nodes that a library
-- row referenced unless every save included the library.
--
-- Clients without these columns keep working: omitted fields keep their
-- stored values on update and default to NULL on insert. Clients that send
-- them fall back to writing without them while this migration is pending.
--
-- archive_rsip_nodes_and_remove (20260716000000) writes library rows on the
-- server, so it records the same two values. Its signature, caller checks
-- and grants are unchanged; the search_path matches the hardened value set by
-- 20260920000000.
BEGIN;

ALTER TABLE public.rsip_policy_library
  ADD COLUMN IF NOT EXISTS original_parent_id uuid,
  ADD COLUMN IF NOT EXISTS original_parent_title text;

CREATE OR REPLACE FUNCTION public.archive_rsip_nodes_and_remove(
  p_intent_key text,
  p_node_ids uuid[]
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_requested_node_ids uuid[];
  v_recorded_request_ids uuid[];
  v_intent_node_ids uuid[];
  v_live_node_ids uuid[];
  v_frontier_ids uuid[];
  v_child_ids uuid[];
  v_archived_at timestamptz := now();
  v_library_result jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required'
      USING ERRCODE = '28000';
  END IF;

  IF p_intent_key IS NULL OR btrim(p_intent_key) = '' THEN
    RAISE EXCEPTION 'p_intent_key must not be empty'
      USING ERRCODE = '22023';
  END IF;

  IF p_node_ids IS NULL OR cardinality(p_node_ids) = 0 THEN
    RETURN jsonb_build_object(
      'removed_node_ids', '[]'::jsonb,
      'library_entries', '[]'::jsonb
    );
  END IF;

  SELECT array_agg(node_id ORDER BY node_id)
  INTO v_requested_node_ids
  FROM (
    SELECT DISTINCT unnest(p_node_ids) AS node_id
  ) AS requested;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(
      v_user_id::text || ':archive_nodes:' || p_intent_key,
      0
    )
  );

  SELECT intent.request_node_ids, intent.affected_node_ids
  INTO v_recorded_request_ids, v_intent_node_ids
  FROM public.rsip_atomic_intents AS intent
  WHERE intent.user_id = v_user_id
    AND intent.intent_kind = 'archive_nodes'
    AND intent.intent_key = p_intent_key;

  IF FOUND THEN
    IF v_recorded_request_ids <> v_requested_node_ids THEN
      RAISE EXCEPTION 'RSIP archive intent key was reused for another request'
        USING ERRCODE = '22023';
    END IF;

    SELECT COALESCE(
      jsonb_agg(to_jsonb(entry) ORDER BY entry.updated_at DESC, entry.id),
      '[]'::jsonb
    )
    INTO v_library_result
    FROM public.rsip_policy_library AS entry
    WHERE entry.user_id = v_user_id
      AND entry.id = ANY(v_intent_node_ids);

    RETURN jsonb_build_object(
      'removed_node_ids', to_jsonb(v_intent_node_ids),
      'library_entries', v_library_result
    );
  END IF;

  -- Lock roots first. FK checks take a conflicting KEY SHARE lock, so after
  -- this succeeds no concurrent transaction can attach a new direct child.
  SELECT COALESCE(
    array_agg(locked_node.id ORDER BY locked_node.id),
    ARRAY[]::uuid[]
  )
  INTO v_live_node_ids
  FROM (
    SELECT node.id, node.user_id
    FROM public.rsip_nodes AS node
    WHERE node.id = ANY(p_node_ids)
    ORDER BY node.id
    FOR UPDATE
  ) AS locked_node;

  IF cardinality(v_live_node_ids) = 0 THEN
    v_intent_node_ids := v_requested_node_ids;
    INSERT INTO public.rsip_atomic_intents (
      user_id,
      intent_kind,
      intent_key,
      request_node_ids,
      affected_node_ids
    )
    VALUES (
      v_user_id,
      'archive_nodes',
      p_intent_key,
      v_requested_node_ids,
      v_intent_node_ids
    );

    SELECT COALESCE(
      jsonb_agg(to_jsonb(entry) ORDER BY entry.updated_at DESC, entry.id),
      '[]'::jsonb
    )
    INTO v_library_result
    FROM public.rsip_policy_library AS entry
    WHERE entry.user_id = v_user_id
      AND entry.id = ANY(v_intent_node_ids);

    RETURN jsonb_build_object(
      'removed_node_ids', to_jsonb(v_intent_node_ids),
      'library_entries', v_library_result
    );
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.rsip_nodes AS root_node
    WHERE root_node.id = ANY(v_live_node_ids)
      AND root_node.user_id <> v_user_id
  ) THEN
    RAISE EXCEPTION 'RSIP node belongs to another user'
      USING ERRCODE = '42501';
  END IF;

  -- Walk one locked frontier at a time. Every parent in a frontier is already
  -- FOR UPDATE locked before its children are read, closing the cascade race
  -- at every depth instead of only for the requested roots.
  v_frontier_ids := v_live_node_ids;
  LOOP
    SELECT COALESCE(
      array_agg(locked_child.id ORDER BY locked_child.id),
      ARRAY[]::uuid[]
    )
    INTO v_child_ids
    FROM (
      SELECT child.id
      FROM public.rsip_nodes AS child
      WHERE child.parent_id = ANY(v_frontier_ids)
        AND NOT child.id = ANY(v_live_node_ids)
      ORDER BY child.id
      FOR UPDATE
    ) AS locked_child;

    EXIT WHEN cardinality(v_child_ids) = 0;

    v_live_node_ids := v_live_node_ids || v_child_ids;
    v_frontier_ids := v_child_ids;
  END LOOP;

  -- Legacy rows may predate the composite tenant FK above. Never let a root
  -- delete cascade into another user's row; abort the transaction instead.
  IF EXISTS (
    SELECT 1
    FROM public.rsip_nodes AS descendant
    WHERE descendant.id = ANY(v_live_node_ids)
      AND descendant.user_id <> v_user_id
  ) THEN
    RAISE EXCEPTION 'RSIP tree contains a node owned by another user'
      USING ERRCODE = '42501';
  END IF;

  INSERT INTO public.rsip_policy_library AS existing (
    id,
    user_id,
    title,
    rule,
    type,
    emoji,
    cumulative_execution_days,
    internalization_progress,
    last_active_at,
    times_used,
    use_timer,
    timer_minutes,
    is_passive,
    original_parent_id,
    original_parent_title,
    updated_at
  )
  SELECT
    node.id,
    v_user_id,
    node.title,
    node.rule,
    node.type,
    node.emoji,
    GREATEST(
      COALESCE(node.cumulative_execution_days, 0),
      COALESCE(node.total_executions, 0),
      0
    ),
    LEAST(
      100::numeric,
      GREATEST(
        COALESCE(node.cumulative_execution_days, 0),
        COALESCE(node.total_executions, 0),
        0
      ) * 100.0 / 60.0
    ),
    v_archived_at,
    1,
    node.use_timer,
    node.timer_minutes,
    node.is_passive,
    node.parent_id,
    parent_node.title,
    v_archived_at
  FROM public.rsip_nodes AS node
  LEFT JOIN public.rsip_nodes AS parent_node
    ON parent_node.user_id = v_user_id
   AND parent_node.id = node.parent_id
  WHERE node.user_id = v_user_id
    AND node.id = ANY(v_live_node_ids)
  ON CONFLICT (user_id, id) DO UPDATE SET
    title = EXCLUDED.title,
    rule = EXCLUDED.rule,
    type = COALESCE(EXCLUDED.type, existing.type),
    emoji = COALESCE(EXCLUDED.emoji, existing.emoji),
    cumulative_execution_days = GREATEST(
      existing.cumulative_execution_days,
      EXCLUDED.cumulative_execution_days
    ),
    internalization_progress = GREATEST(
      existing.internalization_progress,
      EXCLUDED.internalization_progress
    ),
    last_active_at = GREATEST(
      existing.last_active_at,
      EXCLUDED.last_active_at
    ),
    times_used = existing.times_used,
    use_timer = EXCLUDED.use_timer,
    timer_minutes = COALESCE(
      EXCLUDED.timer_minutes,
      existing.timer_minutes
    ),
    is_passive = EXCLUDED.is_passive,
    -- The latest position wins, including "no parent".
    original_parent_id = EXCLUDED.original_parent_id,
    original_parent_title = EXCLUDED.original_parent_title,
    updated_at = now();

  DELETE FROM public.rsip_nodes
  WHERE user_id = v_user_id
    AND id = ANY(v_live_node_ids);

  SELECT array_agg(node_id ORDER BY node_id)
  INTO v_intent_node_ids
  FROM (
    SELECT DISTINCT unnest(v_requested_node_ids || v_live_node_ids) AS node_id
  ) AS affected;

  INSERT INTO public.rsip_atomic_intents (
    user_id,
    intent_kind,
    intent_key,
    request_node_ids,
    affected_node_ids
  )
  VALUES (
    v_user_id,
    'archive_nodes',
    p_intent_key,
    v_requested_node_ids,
    v_intent_node_ids
  );

  SELECT COALESCE(
    jsonb_agg(to_jsonb(entry) ORDER BY entry.updated_at DESC, entry.id),
    '[]'::jsonb
  )
  INTO v_library_result
  FROM public.rsip_policy_library AS entry
  WHERE entry.user_id = v_user_id
    AND entry.id = ANY(v_intent_node_ids);

  RETURN jsonb_build_object(
    'removed_node_ids', to_jsonb(v_intent_node_ids),
    'library_entries', v_library_result
  );
END;
$$;

REVOKE ALL ON FUNCTION public.archive_rsip_nodes_and_remove(text, uuid[])
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.archive_rsip_nodes_and_remove(text, uuid[])
  TO authenticated;

COMMIT;
