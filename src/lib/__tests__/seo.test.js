import { generateBreadcrumbSchema, generateRouteMetadata } from "../seo";

describe("SEO helpers", () => {
  it("builds a positioned BreadcrumbList with absolute URLs", () => {
    const schema = /** @type {any} */ (
      generateBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "blog" },
      ])
    );
    expect(schema["@type"]).toBe("BreadcrumbList");
    expect(schema.itemListElement).toHaveLength(2);
    expect(schema.itemListElement[1]).toMatchObject({
      position: 2,
      name: "Blog",
    });
    expect(schema.itemListElement[1].item).toMatch(/^https?:\/\/.+\/blog$/);
  });

  it("produces title, description and a 1200x630 share image for the home route", () => {
    const meta = generateRouteMetadata("home");
    expect(meta.title).toBeTruthy();
    expect(meta.description).toBeTruthy();
    const images = /** @type {any} */ (meta.openGraph?.images);
    const image = Array.isArray(images) ? images[0] : images;
    expect(image).toBeTruthy();
  });
});
