import type { User } from "@supabase/supabase-js";

/**
 * Super Admin (platform owner) gate — Meeet Creations.
 *
 * Allowlist comes from the server-only SUPER_ADMIN_EMAILS env var
 * (comma-separated). When unset it defaults to Gurmeet's two
 * addresses so the feature works without a hosting change; set the
 * env var to override.
 *
 * A matching email alone is NOT enough: email/password signup in
 * this deployment auto-confirms, so anyone could register an
 * allowlisted address they don't own. We therefore also require a
 * Google identity on the account (Google verifies mailbox
 * ownership). Gurmeet signs in with Google, so this is invisible
 * to him and closes the impersonation hole.
 */
const DEFAULT_SUPER_ADMIN_EMAILS = [
  "meeetcreations@gmail.com",
  "meeet.chd@gmail.com",
];

export function superAdminEmails(): string[] {
  const raw = process.env.SUPER_ADMIN_EMAILS;
  const list = raw
    ? raw.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean)
    : DEFAULT_SUPER_ADMIN_EMAILS;
  return list;
}

export function isSuperAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return superAdminEmails().includes(email.trim().toLowerCase());
}

export function isSuperAdmin(user: User | null | undefined): boolean {
  if (!user || !isSuperAdminEmail(user.email)) return false;
  const providers = new Set<string>();
  const meta = user.app_metadata as { provider?: string; providers?: string[] } | undefined;
  if (meta?.provider) providers.add(meta.provider);
  meta?.providers?.forEach((p) => providers.add(p));
  user.identities?.forEach((i) => providers.add(i.provider));
  return providers.has("google");
}
