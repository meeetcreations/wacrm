import { NextResponse } from "next/server";

import { requireSuperAdmin } from "@/lib/admin/guard";
import { parsePost } from "@/lib/blog/input";

export async function GET() {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { data, error } = await auth.db
    .from("blog_posts")
    .select("id, slug, title, description, body, published, published_at")
    .order("created_at", { ascending: false });
  if (error) {
    return NextResponse.json({ error: `Could not load posts (migration 072 applied?): ${error.message}` }, { status: 500 });
  }
  return NextResponse.json({ posts: data });
}

export async function POST(req: Request) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const parsed = parsePost(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const { error } = await auth.db.from("blog_posts").insert({
    ...parsed.post,
    published_at: parsed.post.published ? new Date().toISOString() : null,
  });
  if (error) {
    const taken = error.code === "23505";
    return NextResponse.json({ error: taken ? "Another post already uses this URL name." : error.message }, { status: taken ? 409 : 500 });
  }
  return NextResponse.json({ ok: true });
}
