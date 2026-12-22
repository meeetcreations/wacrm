import { NextResponse } from "next/server";
import { requireSuperAdmin } from "@/lib/admin/guard";
import { isSuperAdminEmail } from "@/lib/auth/super-admin";

/**
 * Disable / re-enable a client account.
 * Disable = set accounts.is_disabled + ban every member's auth user
 * (Supabase Auth admin API) so they cannot sign in at all.
 * Enable = clear flag + unban. Refuses to touch an account that
 * contains a Super Admin, so Gurmeet can never lock himself out.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const disabled = body?.disabled !== false;
  const db = auth.db;

  const { data: members, error: mErr } = await db
    .from("profiles")
    .select("user_id, email")
    .eq("account_id", id);
  if (mErr) return NextResponse.json({ error: mErr.message }, { status: 500 });
  if (!members?.length) return NextResponse.json({ error: "Account not found" }, { status: 404 });
  if (members.some((m) => isSuperAdminEmail(m.email) || m.user_id === auth.user.id)) {
    return NextResponse.json(
      { error: "Super Admin account cannot be disabled" },
      { status: 400 },
    );
  }

  const { error: flagErr } = await db
    .from("accounts")
    .update({
      is_disabled: disabled,
      disabled_at: disabled ? new Date().toISOString() : null,
      disabled_reason: disabled ? (body?.reason ?? null) : null,
    })
    .eq("id", id);
  if (flagErr) {
    return NextResponse.json(
      { error: `Flag update failed (migration 071 applied?): ${flagErr.message}` },
      { status: 500 },
    );
  }

  const failures: string[] = [];
  for (const m of members) {
    const { error } = await db.auth.admin.updateUserById(m.user_id, {
      ban_duration: disabled ? "876000h" : "none",
    });
    if (error) failures.push(`${m.email}: ${error.message}`);
  }
  return NextResponse.json({ ok: failures.length === 0, disabled, failures });
}
