-- 071_super_admin.sql — Meeet Creations Super Admin
-- Adds a disable flag on accounts. Enforcement is done by the app:
-- the Super Admin API bans the account members' auth users via the
-- Supabase Auth admin API (login blocked) and sets this flag for
-- display/audit. RLS policies are intentionally untouched.
ALTER TABLE accounts
  ADD COLUMN IF NOT EXISTS is_disabled BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS disabled_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS disabled_reason TEXT;
