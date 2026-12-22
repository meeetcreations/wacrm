import { NextResponse } from "next/server";
import { requireSuperAdmin } from "@/lib/admin/guard";

/** Read-only "view as" — recent contacts + conversations for one account. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  const db = auth.db;

  const [{ data: contacts }, { data: conversations }] = await Promise.all([
    db.from("contacts")
      .select("id, name, phone, email, created_at")
      .eq("account_id", id)
      .order("created_at", { ascending: false })
      .limit(50),
    db.from("conversations")
      .select("id, status, last_message_text, last_message_at, unread_count, contact_id")
      .eq("account_id", id)
      .order("last_message_at", { ascending: false, nullsFirst: false })
      .limit(50),
  ]);

  const contactName = new Map((contacts ?? []).map((c) => [c.id, c.name || c.phone]));
  return NextResponse.json({
    contacts: contacts ?? [],
    conversations: (conversations ?? []).map((c) => ({
      ...c,
      contactLabel: contactName.get(c.contact_id) ?? c.contact_id,
    })),
  });
}
