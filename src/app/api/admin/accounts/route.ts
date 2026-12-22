import { NextResponse } from "next/server";
import { requireSuperAdmin } from "@/lib/admin/guard";

export async function GET() {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const db = auth.db;

  // Tolerate migration 071 not being applied yet.
  let { data: accounts, error } = await db
    .from("accounts")
    .select("id, name, owner_user_id, created_at, is_disabled, disabled_at")
    .order("created_at", { ascending: true });
  if (error) {
    const retry = await db
      .from("accounts")
      .select("id, name, owner_user_id, created_at")
      .order("created_at", { ascending: true });
    if (retry.error) return NextResponse.json({ error: retry.error.message }, { status: 500 });
    accounts = (retry.data ?? []).map((a) => ({ ...a, is_disabled: false, disabled_at: null }));
  }

  const [{ data: profiles }, { data: waConfigs }] = await Promise.all([
    db.from("profiles").select("user_id, full_name, email, account_id, account_role"),
    db.from("whatsapp_config").select("account_id, phone_number_id, status"),
  ]);

  const count = async (table: string, accountId: string) => {
    const { count: c } = await db
      .from(table)
      .select("id", { count: "exact", head: true })
      .eq("account_id", accountId);
    return c ?? 0;
  };

  const result = await Promise.all(
    (accounts ?? []).map(async (a) => {
      const members = (profiles ?? []).filter((p) => p.account_id === a.id);
      const owner = members.find((m) => m.user_id === a.owner_user_id);
      const wa = (waConfigs ?? []).find((w) => w.account_id === a.id);
      const [contacts, conversations] = await Promise.all([
        count("contacts", a.id),
        count("conversations", a.id),
      ]);
      return {
        id: a.id,
        name: a.name,
        createdAt: a.created_at,
        isDisabled: Boolean(a.is_disabled),
        disabledAt: a.disabled_at ?? null,
        owner: owner ? { name: owner.full_name, email: owner.email } : null,
        memberCount: members.length,
        members: members.map((m) => ({
          name: m.full_name, email: m.email, role: m.account_role,
        })),
        whatsapp: wa ? { phoneNumberId: wa.phone_number_id, status: wa.status } : null,
        contacts,
        conversations,
      };
    }),
  );
  return NextResponse.json({ accounts: result });
}
