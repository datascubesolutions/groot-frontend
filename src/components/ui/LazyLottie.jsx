"use client";

import { useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ClientLottie = dynamic(() => import("@/components/ui/ClientLottie"), {
  ssr: false,
});

/** Parsed animations, shared between instances (e.g. desktop + mobile copies). */
const cache = new Map();

/**
 * @param {string} src
 * @returns {Promise<object>}
 */
function loadAnimation(src) {
  if (!cache.has(src)) {
    const promise = fetch(src).then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${src}`);
      return res.json();
    });
    promise.catch(() => cache.delete(src));
    cache.set(src, promise);
  }
  return cache.get(src);
}

/**
 * Run `cb` when the browser is idle (or after `timeout` ms at the latest).
 * @param {() => void} cb
 * @param {number} timeout
 * @returns {() => void} cancel
 */
function whenIdle(cb, timeout) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(cb, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(cb, 200);
  return () => window.clearTimeout(id);
}

/** Last time the page scrolled (shared by all instances). */
let lastScrollAt = 0;
if (typeof window !== "undefined") {
  window.addEventListener(
    "scroll",
    () => {
      lastScrollAt = performance.now();
    },
    { passive: true }
  );
}

const SCROLL_QUIET_MS = 150;

/**
 * Run `cb` once scrolling has paused for SCROLL_QUIET_MS. Building a Lottie
 * player is one ~70ms block of work on a phone; doing it mid-scroll drops
 * frames, doing it in a pause is invisible.
 * @param {() => void} cb
 * @returns {() => void} cancel
 */
function whenScrollPaused(cb) {
  let timer = 0;
  const check = () => {
    const quietFor = performance.now() - lastScrollAt;
    if (quietFor >= SCROLL_QUIET_MS) cb();
    else timer = window.setTimeout(check, SCROLL_QUIET_MS - quietFor + 10);
  };
  check();
  return () => window.clearTimeout(timer);
}

/**
 * Lottie animation whose JSON (served from /public, so it is cached by the
 * browser and never parsed as JavaScript) and player are only downloaded when
 * the placeholder comes within `rootMargin` of the viewport. The wrapper is
 * always rendered at its final size, so loading never shifts the layout.
 *
 * @param {{
 *   src: string,
 *   className?: string,
 *   playerClassName?: string,
 *   loop?: boolean,
 *   autoplay?: boolean,
 *   rootMargin?: string,
 * }} props
 */
export default function LazyLottie({
  src,
  className,
  playerClassName = "h-full w-full",
  loop = true,
  autoplay = true,
  rootMargin = "800px",
}) {
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null));
  // With "reduce motion" on, show the first frame as a still image.
  const prefersReducedMotion = useReducedMotion();
  const [animationData, setAnimationData] = useState(
    /** @type {object | null} */ (null)
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;

    // Warm the player's scripts while the page is idle after load, so they
    // are not downloaded and evaluated in the middle of a scroll.
    const cancelWarm = whenIdle(() => {
      import("lottie-react").catch(() => {});
      import("@/components/ui/ClientLottie").catch(() => {});
    }, 4000);

    // Download as soon as it is near; build the player only once scrolling
    // pauses (its box is reserved, so nothing shifts when it appears).
    let cancelStart = () => {};
    const start = () => {
      loadAnimation(src)
        .then((data) => {
          if (cancelled) return;
          cancelStart = whenScrollPaused(() => setAnimationData(data));
        })
        .catch(() => {});
    };

    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => {
        cancelled = true;
        cancelWarm();
        cancelStart();
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          start();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      cancelWarm();
      cancelStart();
      observer.disconnect();
    };
  }, [src, rootMargin]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {animationData && (
        <ClientLottie
          animationData={animationData}
          className={playerClassName}
          loop={prefersReducedMotion ? false : loop}
          autoplay={prefersReducedMotion ? false : autoplay}
        />
      )}
    </div>
  );
}
