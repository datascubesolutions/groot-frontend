// @ts-nocheck -- tests stub browser globals (fetch, gtag, IntersectionObserver)
import { sanitizeHtml } from "../sanitize";

describe("sanitizeHtml", () => {
  it("keeps ordinary article markup", () => {
    const html = "<h2>Title</h2><p>Some <strong>bold</strong> text</p>";
    expect(sanitizeHtml(html)).toBe(html);
  });

  it("strips script tags", () => {
    expect(sanitizeHtml("<p>ok</p><script>alert(1)</script>")).toBe(
      "<p>ok</p>"
    );
  });

  it("strips inline event handlers", () => {
    expect(sanitizeHtml('<img src="/a.png" onerror="alert(1)">')).not.toMatch(
      /onerror/
    );
  });

  it("neutralises javascript: links", () => {
    expect(sanitizeHtml('<a href="javascript:alert(1)">x</a>')).not.toMatch(
      /javascript:/i
    );
  });

  it("returns an empty string for non-string input", () => {
    expect(sanitizeHtml(undefined)).toBe("");
    expect(sanitizeHtml(null)).toBe("");
  });
});
