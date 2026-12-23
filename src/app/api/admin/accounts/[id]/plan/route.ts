import { NextResponse } from "next/server";
import { requireSuperAdmin } from "@/lib/admin/guard";

/** Body: { plan } — 'starter' | 'growth' | 'pro', or '' for no restriction. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  const plan = (await req.json().catch(() => ({})))?.plan;
  if (!["", "starter", "growth", "pro"].includes(plan)) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }
  const { error } = plan
    ? await auth.db.from("account_plan").upsert({ account_id: id, plan }, { onConflict: "account_id" })
    : await auth.db.from("account_plan").delete().eq("account_id", id);
  if (error) {
    return NextResponse.json({ error: `Could not save (migration 074 applied?): ${error.message}` }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
