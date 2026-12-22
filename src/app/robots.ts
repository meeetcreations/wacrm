import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard", "/admin", "/join/"] },
    sitemap: "https://crm.meeetcreations.com/sitemap.xml",
  };
}
