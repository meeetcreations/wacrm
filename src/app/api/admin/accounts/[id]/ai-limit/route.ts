import { NextResponse } from "next/server";
import { requireSuperAdmin } from "@/lib/admin/guard";
import { encrypt, decrypt } from "@/lib/whatsapp/encryption";
import { MANAGED_KEY_PLACEHOLDER, platformAi } from "@/lib/ai/quota";

/**
 * Turn included AI on or off for a client account.
 * Body: { limit } — monthly AI replies; 0 puts the account back on its own key.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  const db = auth.db;
  const limit = Number((await req.json().catch(() => ({})))?.limit);
  if (!Number.isInteger(limit) || limit < 0 || limit > 100000) {
    return NextResponse.json({ error: "Invalid limit" }, { status: 400 });
  }
  const fail = (message: string) => NextResponse.json({ error: message }, { status: 500 });

  const { data: config, error: cErr } = await db
    .from("ai_configs").select("api_key").eq("account_id", id).maybeSingle();
  if (cErr) return fail(cErr.message);

  if (limit === 0) {
    const { error } = await db.from("ai_quota").delete().eq("account_id", id);
    if (error) return fail(error.message);
    // A placeholder key cannot work, so switch AI off until the client adds one.
    let placeholder = false;
    try { placeholder = !!config && decrypt(config.api_key) === MANAGED_KEY_PLACEHOLDER; } catch {}
    if (placeholder) await db.from("ai_configs").delete().eq("account_id", id);
    return NextResponse.json({ ok: true });
  }

  const platform = platformAi();
  if (!platform.apiKey) return fail("Set PLATFORM_AI_API_KEY in hosting first.");

  // `used` is left alone, so changing the limit does not reset this month's count.
  const { error: qErr } = await db
    .from("ai_quota").upsert({ account_id: id, monthly_limit: limit, warned: 0 }, { onConflict: "account_id" });
  if (qErr) return fail(`Could not save (migration 073 applied?): ${qErr.message}`);

  if (!config) {
    const { data: account } = await db.from("accounts").select("owner_user_id").eq("id", id).maybeSingle();
    const { error } = await db.from("ai_configs").insert({
      account_id: id,
      created_by: account?.owner_user_id ?? null,
      provider: "anthropic",
      model: platform.model,
      api_key: encrypt(MANAGED_KEY_PLACEHOLDER),
      is_active: true,
      auto_reply_enabled: false,
    });
    if (error) return fail(error.message);
  }
  return NextResponse.json({ ok: true });
}
