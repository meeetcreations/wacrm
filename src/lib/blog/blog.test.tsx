import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { parsePost, slugify } from "./input";
import { renderMarkdown, safeHref } from "./markdown";

const html = (s: string) => renderToStaticMarkup(<>{renderMarkdown(s)}</>);

describe("blog markdown", () => {
  it("renders headings, lists and bold", () => {
    expect(html("## Rates\n\n- **one**\n- two")).toBe(
      "<h2>Rates</h2><ul><li><strong>one</strong></li><li>two</li></ul>",
    );
  });

  it("never emits raw HTML or script links", () => {
    expect(html("<script>x</script>")).not.toContain("<script>");
    expect(html("[a](javascript:alert)")).not.toContain("href");
    expect(safeHref("//evil.example")).toBeNull();
  });
});

describe("blog input", () => {
  it("builds the URL name from the title", () => {
    expect(slugify("WhatsApp CRM: Which?")).toBe("whatsapp-crm-which");
    expect(parsePost({ title: "Hi there", body: "x" })).toMatchObject({ ok: true, post: { slug: "hi-there" } });
  });

  it("rejects an empty post", () => {
    expect(parsePost({})).toMatchObject({ ok: false });
  });
});
