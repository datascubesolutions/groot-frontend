// @ts-nocheck -- tests stub browser globals (fetch, gtag, IntersectionObserver)
import { pageview, trackConversion, trackEvent } from "../analytics";

describe("analytics", () => {
  afterEach(() => {
    delete window.gtag;
  });

  it("sends custom events through gtag (gtag.js ignores raw dataLayer objects)", () => {
    window.gtag = jest.fn();
    trackEvent("scroll_50", { page_path: "/blog" });
    expect(window.gtag).toHaveBeenCalledWith("event", "scroll_50", {
      page_path: "/blog",
    });
  });

  it("is a no-op when gtag has not loaded (e.g. consent pending)", () => {
    expect(() => trackEvent("cta_click")).not.toThrow();
  });

  it("records page views against the given measurement id", () => {
    window.gtag = jest.fn();
    pageview("/contact?ref=nav", "G-TEST");
    expect(window.gtag).toHaveBeenCalledWith("config", "G-TEST", {
      page_path: "/contact?ref=nav",
    });
  });

  it("reports conversions as standard gtag events", () => {
    window.gtag = jest.fn();
    window.dataLayer = [];
    trackConversion("generate_lead", { form: "contact" });
    expect(window.gtag).toHaveBeenCalledWith("event", "generate_lead", {
      form: "contact",
    });
  });
});
