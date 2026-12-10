// @ts-nocheck -- thin pass-through over next/link; props are next/link's.
"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { forwardRef } from "react";

/**
 * next/link with touch-friendly prefetching.
 *
 * By default Next prefetches every link as it scrolls into view. On a phone
 * that meant ~70 route prefetches (plus their JS chunks) during one scroll of
 * the home page, competing with images for the network and with scrolling
 * for the main thread.
 *
 * On touch devices (no hover), links therefore prefetch on intent instead:
 * the moment a finger touches the link, which is well before the tap
 * completes. Mouse/desktop devices keep Next's default viewport prefetching.
 * An explicit `prefetch` prop is always respected.
 */
const isTouchOnly =
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(hover: none)").matches;

const AppLink = forwardRef(function AppLink(
  { prefetch, onTouchStart, href, ...props },
  ref
) {
  const router = useRouter();

  if (!isTouchOnly || prefetch !== undefined) {
    return (
      <NextLink
        ref={ref}
        href={href}
        prefetch={prefetch}
        onTouchStart={onTouchStart}
        {...props}
      />
    );
  }

  return (
    <NextLink
      ref={ref}
      href={href}
      prefetch={false}
      onTouchStart={(e) => {
        onTouchStart?.(e);
        const url = typeof href === "string" ? href : href?.pathname;
        if (url && url.startsWith("/")) router.prefetch(url);
      }}
      {...props}
    />
  );
});

// Same public type as next/link, so every call site keeps its prop types.
export default /** @type {typeof NextLink} */ (
  /** @type {unknown} */ (AppLink)
);
