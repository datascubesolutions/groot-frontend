// @ts-nocheck
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ScrollTracker() {
  const pathname = usePathname();
  const scrollRef = useRef({
    25: false,
    50: false,
    75: false,
    100: false,
  });

  // Re-arm the thresholds on every route change so depth is tracked per page.
  useEffect(() => {
    scrollRef.current = { 25: false, 50: false, 75: false, 100: false };
    const handleScroll = () => {
      // Every depth is logged: skip measuring the page on further scrolls.
      if (scrollRef.current[100]) return;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;

      const scrollable = documentHeight - windowHeight;
      if (scrollable <= 0) return;
      const scrollPercent = (scrollTop / scrollable) * 100;

      [25, 50, 75, 100].forEach((threshold) => {
        if (scrollPercent >= threshold && !scrollRef.current[threshold]) {
          scrollRef.current[threshold] = true;
          trackEvent(`scroll_${threshold}`, { page_path: pathname });
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Check initially in case page is short
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return null;
}
