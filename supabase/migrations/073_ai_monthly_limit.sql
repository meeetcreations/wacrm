-- 073_ai_monthly_limit.sql — AI included in the plan, with a monthly reply limit.
-- A row here means the account uses the platform's AI key and may make at
-- most monthly_limit AI replies per calendar month (India time). No row
-- means the account uses its own key and nothing changes for it.
-- Only the service role writes: a client must not be able to raise a limit.
CREATE TABLE IF NOT EXISTS ai_quota (
  account_id    uuid PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  monthly_limit integer NOT NULL CHECK (monthly_limit > 0),
  used          integer NOT NULL DEFAULT 0 CHECK (used >= 0),
  period        date NOT NULL DEFAULT date_trunc('month', now() AT TIME ZONE 'Asia/Kolkata')::date,
  -- Highest alert already sent this month: 0, 80 or 100 (percent).
  warned        smallint NOT NULL DEFAULT 0
);

ALTER TABLE notifications DROP CONSTRAINT IF EXISTS notifications_type_check;
ALTER TABLE notifications ADD CONSTRAINT notifications_type_check
  CHECK (type IN ('conversation_assigned', 'ai_limit'));

ALTER TABLE ai_quota ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ai_quota_select ON ai_quota;
CREATE POLICY ai_quota_select ON ai_quota FOR SELECT
  USING (is_account_member(account_id, 'admin'));

-- Takes one reply from this month's allowance. The single UPDATE locks the
-- row, so simultaneous messages cannot go over the limit. At 80% and 100% it
-- also notifies the account's owner and admins, once each per month.
CREATE OR REPLACE FUNCTION claim_ai_quota(p_account uuid) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  m date := date_trunc('month', now() AT TIME ZONE 'Asia/Kolkata')::date;
  q ai_quota;
  level smallint;
BEGIN
  UPDATE ai_quota
     SET used = CASE WHEN period = m THEN used + 1 ELSE 1 END,
         warned = CASE WHEN period = m THEN warned ELSE 0 END,
         period = m
   WHERE account_id = p_account
     AND (CASE WHEN period = m THEN used ELSE 0 END) < monthly_limit
  RETURNING * INTO q;
  IF NOT FOUND THEN
    RETURN false;
  END IF;

  level := CASE WHEN q.used >= q.monthly_limit THEN 100
                WHEN q.used * 5 >= q.monthly_limit * 4 THEN 80
                ELSE 0 END;
  IF level > q.warned THEN
    -- A failed alert must not cost the customer their reply.
    BEGIN
      INSERT INTO notifications (account_id, user_id, type, title, body)
      SELECT p_account, p.user_id, 'ai_limit',
             CASE WHEN level = 100 THEN 'AI reply limit used up'
                  ELSE '80% of AI replies used' END,
             CASE WHEN level = 100
                  THEN format('All %s AI replies for this month are used. New messages wait in your inbox until next month.', q.monthly_limit)
                  ELSE format('%s of %s AI replies used this month.', q.used, q.monthly_limit) END
        FROM profiles p
       WHERE p.account_id = p_account AND p.account_role::text IN ('owner', 'admin');
      UPDATE ai_quota SET warned = level WHERE account_id = p_account;
    EXCEPTION WHEN OTHERS THEN
      RAISE WARNING 'ai quota alert failed: %', SQLERRM;
    END;
  END IF;
  RETURN true;
END $$;

-- Gives the reply back when the AI provider call failed.
CREATE OR REPLACE FUNCTION release_ai_quota(p_account uuid) RETURNS void
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  UPDATE ai_quota SET used = used - 1 WHERE account_id = p_account AND used > 0;
$$;

REVOKE ALL ON FUNCTION claim_ai_quota(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION release_ai_quota(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION claim_ai_quota(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION release_ai_quota(uuid) TO service_role;
