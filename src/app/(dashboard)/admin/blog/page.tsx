"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { slugify, type PostInput } from "@/lib/blog/input";
import { renderMarkdown } from "@/lib/blog/markdown";

type Post = PostInput & { id: string; published_at: string | null };

const EMPTY: PostInput = { title: "", slug: "", description: "", body: "", published: false };

export default function BlogAdminPage() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<string | null>(null); // post id, or "new"
  const [form, setForm] = useState<PostInput>(EMPTY);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/blog");
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(res.status === 403 ? "Access denied — Super Admin only." : (json.error ?? "Failed to load posts."));
      return;
    }
    setPosts(json.posts);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const open = (post: Post | null) => {
    setEditing(post ? post.id : "new");
    setForm(post ? { ...post } : EMPTY);
    setError("");
    setNotice("");
  };

  const set = (patch: Partial<PostInput>) => setForm((f) => ({ ...f, ...patch }));

  const save = async (published: boolean) => {
    setBusy(true);
    setError("");
    const isNew = editing === "new";
    const res = await fetch(isNew ? "/api/admin/blog" : `/api/admin/blog/${editing}`, {
      method: isNew ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, published }),
    });
    const json = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(json.error ?? "Could not save.");
      return;
    }
    setEditing(null);
    setNotice(published ? "Published. It is live on /blog." : "Saved as draft.");
    void load();
  };

  const remove = async (post: Post) => {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/blog/${post.id}`, { method: "DELETE" });
    if (!res.ok) setError("Could not delete the post.");
    void load();
  };

  if (!posts) return <div className="p-6 text-sm text-muted-foreground">{error || "Loading…"}</div>;

  return (
    <div className="mx-auto w-full max-w-3xl p-4 sm:p-6">
      <Link href="/admin" className="text-sm text-muted-foreground hover:underline">
        Back to Super Admin
      </Link>
      <div className="mt-2 flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">Blog posts</h1>
        {!editing && <Button onClick={() => open(null)}>New post</Button>}
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      {notice && <p role="status" className="mt-3 text-sm text-primary">{notice}</p>}

      {editing ? (
        <div className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={form.title}
              maxLength={160}
              onChange={(e) =>
                set({
                  title: e.target.value,
                  // Follow the title until the post has its own URL name.
                  ...(editing === "new" && form.slug === slugify(form.title) ? { slug: slugify(e.target.value) } : {}),
                })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="slug">URL name (crm.meeetcreations.com/blog/…)</Label>
            <Input id="slug" value={form.slug} maxLength={80} onChange={(e) => set({ slug: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="description">Short description (shown on Google)</Label>
            <Textarea id="description" value={form.description} maxLength={300} onChange={(e) => set({ description: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="body">Post</Label>
            <Textarea id="body" className="min-h-72" value={form.body} onChange={(e) => set({ body: e.target.value })} />
            <p className="text-xs text-muted-foreground">
              Start a line with ## for a heading or - for a list. Use **bold** and [link text](https://example.com).
            </p>
          </div>
          {form.body && (
            <div className="space-y-2 rounded-xl border border-border p-4 text-sm [&_a]:underline [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-5">
              <p className="text-xs text-muted-foreground">Preview</p>
              {renderMarkdown(form.body)}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Button disabled={busy} onClick={() => save(true)}>Publish</Button>
            <Button disabled={busy} variant="outline" onClick={() => save(false)}>Save as draft</Button>
            <Button disabled={busy} variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
          </div>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {posts.length === 0 && <li className="text-sm text-muted-foreground">No posts yet.</li>}
          {posts.map((post) => (
            <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
              <div>
                <div className="font-medium">{post.title}</div>
                <div className="text-xs text-muted-foreground">
                  {post.published ? "Published" : "Draft"} · /blog/{post.slug}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => open(post)}>Edit</Button>
                <Button variant="ghost" size="sm" onClick={() => remove(post)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
