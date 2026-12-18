// @ts-nocheck -- thin pass-through over next/link; props are next/link's.
"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { forwardRef } from "react";

/**
 * next/link that prefetches on intent instead of on sight.
 *
 * By default Next prefetches every link that scrolls into view: 20-45 page
 * downloads during one scroll, competing with scrolling for the main thread.
 * Here a page is fetched when the visitor points at, focuses or touches its
 * link, which is still before the click completes.
 * An explicit `prefetch` prop is always respected.
 */
const AppLink = forwardRef(function AppLink(
  { prefetch, onMouseEnter, onFocus, onTouchStart, href, ...props },
  ref
) {
  const router = useRouter();

  const onIntent = (handler) => (event) => {
    handler?.(event);
    if (prefetch !== undefined) return;
    const url = typeof href === "string" ? href : href?.pathname;
    if (url?.startsWith("/")) router.prefetch(url);
  };

  return (
    <NextLink
      ref={ref}
      href={href}
      prefetch={prefetch ?? false}
      onMouseEnter={onIntent(onMouseEnter)}
      onFocus={onIntent(onFocus)}
      onTouchStart={onIntent(onTouchStart)}
      {...props}
    />
  );
});

// Same public type as next/link, so every call site keeps its prop types.
export default /** @type {typeof NextLink} */ (
  /** @type {unknown} */ (AppLink)
);
