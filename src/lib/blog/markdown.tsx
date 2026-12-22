import type { ReactNode } from "react";

// Small markdown subset for blog posts: "## " and "### " headings, "- "
// lists, paragraphs, **bold** and [links](https://…). Output is React
// elements only, so post text can never inject HTML.

export function safeHref(url: string): string | null {
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url) ? url : null;
}

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const href = safeHref(link[2]);
      return href ? (
        <a key={i} href={href} rel="noopener">
          {link[1]}
        </a>
      ) : (
        link[1]
      );
    }
    return part;
  });
}

export function renderMarkdown(source: string): ReactNode[] {
  const blocks: ReactNode[] = [];
  let items: string[] = [];
  let para: string[] = [];
  const flush = () => {
    const key = blocks.length;
    if (para.length) blocks.push(<p key={key}>{inline(para.join(" "))}</p>);
    if (items.length) {
      blocks.push(
        <ul key={blocks.length}>
          {items.map((item, i) => (
            <li key={i}>{inline(item)}</li>
          ))}
        </ul>,
      );
    }
    para = [];
    items = [];
  };
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    const heading = /^(#{2,3})\s+(.*)$/.exec(line);
    if (!line) flush();
    else if (heading) {
      flush();
      const Tag = heading[1] === "##" ? "h2" : "h3";
      blocks.push(<Tag key={blocks.length}>{inline(heading[2])}</Tag>);
    } else if (line.startsWith("- ")) {
      if (para.length) flush();
      items.push(line.slice(2));
    } else {
      if (items.length) flush();
      para.push(line);
    }
  }
  flush();
  return blocks;
}
