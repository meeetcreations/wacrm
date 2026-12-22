export interface PostInput {
  slug: string;
  title: string;
  description: string;
  body: string;
  published: boolean;
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "");
}

export function parsePost(
  raw: unknown,
): { ok: true; post: PostInput } | { ok: false; error: string } {
  const r = (raw ?? {}) as Record<string, unknown>;
  const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const title = text(r.title);
  const slug = text(r.slug) || slugify(title);
  const description = text(r.description);
  const body = text(r.body);

  if (!title || title.length > 160) return { ok: false, error: "Title is required (up to 160 characters)." };
  if (slug.length > 80 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    return { ok: false, error: "URL name can use small letters, numbers and hyphens only." };
  }
  if (description.length > 300) return { ok: false, error: "Description can be up to 300 characters." };
  if (!body || body.length > 50000) return { ok: false, error: "Post text is required (up to 50,000 characters)." };

  return { ok: true, post: { slug, title, description, body, published: r.published === true } };
}
