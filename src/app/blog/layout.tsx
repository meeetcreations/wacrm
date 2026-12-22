import Link from "next/link";
import type { ReactNode } from "react";

import "./blog.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="blog">
      <nav className="blog-nav" aria-label="Blog">
        <div>
          <a href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Meeet Creations CRM home" />
          </a>
          <span style={{ display: "flex", gap: 20 }}>
            <Link href="/blog">Blog</Link>
            <a href="/#pricing">Pricing</a>
            <a href="/login">Log in</a>
          </span>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
