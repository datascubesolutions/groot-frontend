// @ts-nocheck -- tests stub browser globals (fetch, gtag, IntersectionObserver)
import { fetchHomepageContent } from "../cms/homepage";

const respond = (body, ok = true) =>
  Promise.resolve({ ok, json: () => Promise.resolve(body) });

describe("fetchHomepageContent", () => {
  afterEach(() => {
    delete global.fetch;
  });

  it("returns published CMS content and caches it for 60s (ISR)", async () => {
    const content = { isDynamic: true, hero: { title: "Hello" } };
    global.fetch = jest.fn(() => respond({ result: { data: content } }));

    await expect(fetchHomepageContent()).resolves.toEqual(content);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ method: "POST", next: { revalidate: 60 } })
    );
  });

  it("accepts the alternate { data } payload shape", async () => {
    const content = { isDynamic: true };
    global.fetch = jest.fn(() => respond({ data: content }));
    await expect(fetchHomepageContent()).resolves.toEqual(content);
  });

  it("falls back to built-in defaults when the CMS is not in dynamic mode", async () => {
    global.fetch = jest.fn(() =>
      respond({ result: { data: { isDynamic: false } } })
    );
    await expect(fetchHomepageContent()).resolves.toBeNull();
  });

  it("falls back to defaults on HTTP errors", async () => {
    global.fetch = jest.fn(() => respond({}, false));
    await expect(fetchHomepageContent()).resolves.toBeNull();
  });

  it("falls back to defaults when the request throws", async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error("offline")));
    await expect(fetchHomepageContent()).resolves.toBeNull();
  });
});
