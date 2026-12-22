import { createClient } from "@supabase/supabase-js";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  body: string;
  published_at: string | null;
  updated_at: string;
}

const COLUMNS = "slug, title, description, body, published_at, updated_at";

// Anonymous client: row level security returns published posts only.
function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function listPosts(): Promise<BlogPost[]> {
  const client = db();
  if (!client) return [];
  const { data, error } = await client
    .from("blog_posts")
    .select(COLUMNS)
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(200);
  if (error) {
    console.error("blog: could not list posts", error.message);
    return [];
  }
  return data ?? [];
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  const client = db();
  if (!client) return null;
  const { data, error } = await client
    .from("blog_posts")
    .select(COLUMNS)
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) console.error("blog: could not load post", error.message);
  return data;
}

export function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(iso));
}
