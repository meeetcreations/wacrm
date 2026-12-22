import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { renderMarkdown } from "@/lib/blog/markdown";
import { formatDate, getPost } from "@/lib/blog/posts";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  const url = `https://crm.meeetcreations.com/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      images: ["https://crm.meeetcreations.com/og-image.png"],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return (
    <article>
      <span className="blog-date">{formatDate(post.published_at)}</span>
      <h1>{post.title}</h1>
      {renderMarkdown(post.body)}
      <div className="blog-cta">
        <h2>See it with your own enquiries</h2>
        <p>Shared inbox, instant welcome replies and follow-ups, set up for you.</p>
        <a href="https://wa.me/918000006591?text=Hi!%20I%20would%20like%20a%20demo%20of%20Meeet%20Creations%20CRM.">
          Book a free demo
        </a>
      </div>
    </article>
  );
}
