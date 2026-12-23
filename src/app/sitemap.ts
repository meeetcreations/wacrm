import type { MetadataRoute } from "next";

import { listPosts } from "@/lib/blog/posts";

export const dynamic = "force-dynamic";

const SITE = "https://crm.meeetcreations.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPosts();
  return [
    { url: `${SITE}/` },
    { url: `${SITE}/pricing` },
    { url: `${SITE}/blog` },
    { url: `${SITE}/privacy-policy` },
    { url: `${SITE}/terms` },
    { url: `${SITE}/refund-policy` },
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.updated_at })),
  ];
}
