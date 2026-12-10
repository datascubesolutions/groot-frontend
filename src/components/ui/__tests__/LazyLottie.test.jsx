// @ts-nocheck -- tests stub browser globals (fetch, gtag, IntersectionObserver)
import { act, render, screen, waitFor } from "@testing-library/react";

jest.mock("next/dynamic", () => () => {
  const Player = ({ autoplay, loop }) => (
    <div
      data-testid="lottie-player"
      data-autoplay={String(autoplay)}
      data-loop={String(loop)}
    />
  );
  return Player;
});

// The idle warm-up imports the real player; jsdom has no canvas for it.
jest.mock("lottie-react", () => ({}));
jest.mock("@/components/ui/ClientLottie", () => ({}));

let mockReducedMotion = false;
jest.mock("framer-motion", () => ({
  useReducedMotion: () => mockReducedMotion,
}));

let observers = [];
beforeEach(() => {
  observers = [];
  global.IntersectionObserver = class {
    constructor(cb, options) {
      this.cb = cb;
      this.options = options;
      this.disconnect = jest.fn();
      observers.push(this);
    }
    observe() {}
  };
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ v: "5.7" }) })
  );
});

afterEach(() => {
  delete global.fetch;
  mockReducedMotion = false;
});

import LazyLottie from "../LazyLottie";

// LazyLottie caches downloads per URL for the page's lifetime, so each test
// uses its own URL to start from an empty cache.

describe("LazyLottie", () => {
  it("reserves its box without downloading anything until near the viewport", () => {
    const { container } = render(
      <LazyLottie src="/lottie/a.json" className="h-20 w-20" />
    );
    const box = container.firstChild;
    expect(box).toHaveClass("h-20", "w-20");
    expect(box).toHaveAttribute("aria-hidden", "true");
    expect(global.fetch).not.toHaveBeenCalled();
    expect(screen.queryByTestId("lottie-player")).toBeNull();
    expect(observers[0].options).toEqual({ rootMargin: "800px" });
  });

  it("fetches the JSON once it scrolls near and then renders the player", async () => {
    render(<LazyLottie src="/lottie/two.json" />);
    act(() => observers[0].cb([{ isIntersecting: true }]));
    expect(observers[0].disconnect).toHaveBeenCalled();
    expect(global.fetch).toHaveBeenCalledWith("/lottie/two.json");
    await waitFor(() =>
      expect(screen.getByTestId("lottie-player")).toBeInTheDocument()
    );
  });

  it("shares one download between instances of the same animation", async () => {
    render(
      <>
        <LazyLottie src="/lottie/three.json" />
        <LazyLottie src="/lottie/three.json" />
      </>
    );
    act(() => observers.forEach((o) => o.cb([{ isIntersecting: true }])));
    await waitFor(() =>
      expect(screen.getAllByTestId("lottie-player")).toHaveLength(2)
    );
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it("shows a still frame when the visitor prefers reduced motion", async () => {
    mockReducedMotion = true;
    render(<LazyLottie src="/lottie/four.json" />);
    act(() => observers[0].cb([{ isIntersecting: true }]));
    const player = await screen.findByTestId("lottie-player");
    expect(player).toHaveAttribute("data-autoplay", "false");
    expect(player).toHaveAttribute("data-loop", "false");
  });

  it("animates normally otherwise", async () => {
    render(<LazyLottie src="/lottie/five.json" />);
    act(() => observers[0].cb([{ isIntersecting: true }]));
    const player = await screen.findByTestId("lottie-player");
    expect(player).toHaveAttribute("data-autoplay", "true");
  });
});
