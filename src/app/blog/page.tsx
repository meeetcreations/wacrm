import type { Metadata } from "next";

import { formatDate, listPosts } from "@/lib/blog/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "WhatsApp CRM Blog",
  description: "Updates and guides on WhatsApp CRM, the WhatsApp Business API and following up with leads.",
  alternates: { canonical: "https://crm.meeetcreations.com/blog" },
  robots: { index: true, follow: true },
};

export default async function BlogIndex() {
  const posts = await listPosts();
  return (
    <>
      <h1>Blog</h1>
      <p>Updates and guides on WhatsApp CRM for growing businesses.</p>
      {posts.length === 0 && <p>No posts yet. Please check back soon.</p>}
      {posts.map((post) => (
        <a key={post.slug} className="blog-card" href={`/blog/${post.slug}`}>
          <span className="blog-date">{formatDate(post.published_at)}</span>
          <h2>{post.title}</h2>
          <p>{post.description}</p>
        </a>
      ))}
    </>
  );
}
