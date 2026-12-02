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
  rootMargin = "300px",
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

    const start = () =>
      loadAnimation(src)
        .then((data) => !cancelled && setAnimationData(data))
        .catch(() => {});

    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => {
        cancelled = true;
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
