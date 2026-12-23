-- 074_account_plan.sql — which plan a client account is on.
-- No row means no restriction, so existing accounts keep working.
-- Only the service role writes: a client must not be able to change a plan.
CREATE TABLE IF NOT EXISTS account_plan (
  account_id uuid PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  plan       text NOT NULL CHECK (plan IN ('starter', 'growth', 'pro'))
);

ALTER TABLE account_plan ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS account_plan_select ON account_plan;
CREATE POLICY account_plan_select ON account_plan FOR SELECT
  USING (is_account_member(account_id, 'viewer'));
