// @ts-nocheck -- tests stub browser globals (fetch, gtag, IntersectionObserver)
jest.mock("marked", () => ({
  marked: { parse: jest.fn(async (md) => `<p>${md}</p>`) },
}));

import {
  fetchInternalBlogList,
  mapInternalApiPostToPost,
  parseMarkdownContent,
} from "../blog-server";

describe("blog-server", () => {
  afterEach(() => {
    delete global.fetch;
  });

  it("maps API posts with sensible defaults", () => {
    const post = mapInternalApiPostToPost({
      id: "abc",
      title: "Hello",
      category: "ENGINEERING",
      isFeatured: "true",
    });
    expect(post).toMatchObject({
      id: "abc",
      slug: "abc",
      title: "Hello",
      category: "Engineering",
      featured: true,
      source: "internal",
      author: { name: "Groot Team" },
    });
  });

  it("returns null for a missing post", () => {
    expect(mapInternalApiPostToPost(null)).toBeNull();
  });

  it("passes HTML through and converts markdown", async () => {
    await expect(parseMarkdownContent("<p>hi</p>")).resolves.toBe("<p>hi</p>");
    await expect(parseMarkdownContent("hi")).resolves.toBe("<p>hi</p>");
    await expect(parseMarkdownContent("")).resolves.toBe("");
  });

  it("fetches the list with a 5 minute cache and tolerates failures", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            result: { data: { blogs: [{ id: "1", slug: "one" }] } },
          }),
      })
    );
    const list = await fetchInternalBlogList();
    expect(list).toHaveLength(1);
    expect(list[0].slug).toBe("one");
    expect(global.fetch.mock.calls[0][1]).toMatchObject({
      next: { revalidate: 300 },
    });

    global.fetch = jest.fn(() => Promise.reject(new Error("down")));
    await expect(fetchInternalBlogList()).resolves.toEqual([]);
  });
});
