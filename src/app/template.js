"use client";

import { useState } from "react";

/** True until the first page has rendered; later renders are navigations. */
let isFirstRender = true;

/**
 * Re-mounted on every navigation: pages after the first fade in gently, so
 * moving around the site feels continuous. The first page load is not
 * animated, so it never delays the initial paint. Reduced-motion users get
 * no animation (see accessibility.css).
 * @param {{ children: import("react").ReactNode }} props
 */
export default function Template({ children }) {
  const [animate] = useState(() => {
    // The server must never animate: its module state outlives one request,
    // so a server-side flag would be false after the first visit and the
    // server HTML would no longer match the client's first (hydration) render.
    if (typeof window === "undefined") return false;
    const value = !isFirstRender;
    isFirstRender = false;
    return value;
  });
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
