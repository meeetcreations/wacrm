import { NextResponse } from "next/server";

import { requireSuperAdmin } from "@/lib/admin/guard";
import { parsePost } from "@/lib/blog/input";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  const parsed = parsePost(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const { data: current, error: findError } = await auth.db
    .from("blog_posts")
    .select("published_at")
    .eq("id", id)
    .maybeSingle();
  if (findError) return NextResponse.json({ error: findError.message }, { status: 500 });
  if (!current) return NextResponse.json({ error: "Post not found" }, { status: 404 });

  const { error } = await auth.db
    .from("blog_posts")
    .update({
      ...parsed.post,
      // Keep the first publish date when a post is edited later.
      published_at: current.published_at ?? (parsed.post.published ? new Date().toISOString() : null),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) {
    const taken = error.code === "23505";
    return NextResponse.json({ error: taken ? "Another post already uses this URL name." : error.message }, { status: taken ? 409 : 500 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  const { error } = await auth.db.from("blog_posts").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
