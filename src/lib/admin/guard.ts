import { NextResponse } from "next/server";
import { createClient as createServiceClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSessionUser } from "@/lib/auth/session-user";
import { isSuperAdmin } from "@/lib/auth/super-admin";

/** Service-role client. Bypasses RLS — only ever call after requireSuperAdmin(). */
let _client: SupabaseClient | null = null;
export function adminDb(): SupabaseClient {
  if (!_client) {
    _client = createServiceClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
  }
  return _client;
}

export async function requireSuperAdmin() {
  const session = await getSessionUser();
  if (!session.ok) return session;
  if (!isSuperAdmin(session.user)) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }
  return { ok: true as const, user: session.user, db: adminDb() };
}
