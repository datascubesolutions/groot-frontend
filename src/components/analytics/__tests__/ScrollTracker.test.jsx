// @ts-nocheck -- tests stub browser globals (fetch, gtag, IntersectionObserver)
import { render } from "@testing-library/react";

const mockTrackEvent = jest.fn();
jest.mock("@/lib/analytics", () => ({
  trackEvent: (...args) => mockTrackEvent(...args),
}));

let mockPath = "/";
jest.mock("next/navigation", () => ({ usePathname: () => mockPath }));

import ScrollTracker from "../ScrollTracker";

const setScroll = (scrollY, scrollHeight = 2000, innerHeight = 1000) => {
  Object.defineProperty(window, "innerHeight", {
    value: innerHeight,
    configurable: true,
  });
  Object.defineProperty(document.documentElement, "scrollHeight", {
    value: scrollHeight,
    configurable: true,
  });
  Object.defineProperty(window, "scrollY", {
    value: scrollY,
    configurable: true,
  });
  window.dispatchEvent(new Event("scroll"));
};

describe("ScrollTracker", () => {
  beforeEach(() => mockTrackEvent.mockClear());

  it("fires each depth threshold once per page", () => {
    mockPath = "/";
    setScroll(0);
    render(<ScrollTracker />);
    setScroll(500);
    setScroll(500);
    expect(mockTrackEvent.mock.calls.map((c) => c[0])).toEqual([
      "scroll_25",
      "scroll_50",
    ]);
    expect(mockTrackEvent).toHaveBeenCalledWith("scroll_50", {
      page_path: "/",
    });
  });

  it("re-arms the thresholds after client-side navigation", () => {
    mockPath = "/";
    setScroll(0);
    const { rerender } = render(<ScrollTracker />);
    setScroll(1000);
    mockTrackEvent.mockClear();

    mockPath = "/blog";
    setScroll(0);
    rerender(<ScrollTracker />);
    setScroll(1000);
    expect(mockTrackEvent).toHaveBeenCalledWith("scroll_100", {
      page_path: "/blog",
    });
  });

  it("ignores pages too short to scroll", () => {
    setScroll(0, 800, 1000);
    render(<ScrollTracker />);
    expect(mockTrackEvent).not.toHaveBeenCalled();
  });
});
