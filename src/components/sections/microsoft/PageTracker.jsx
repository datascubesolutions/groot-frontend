// src/components/sections/microsoft/PageTracker.jsx
"use client";
import { trackEvent } from "@/lib/analytics";
import { useEffect } from "react";

/**
 * One delegated listener that records every link/button click on a Microsoft
 * page (hero buttons, case-study links, related cards, FAQ questions,
 * downloads) with its label, destination and section. Goes through the site's
 * consent-aware analytics layer; renders nothing.
 */
/** @param {{ page: string }} props */
export function PageTracker({ page }) {
  useEffect(() => {
    const main = document.querySelector("main") || document.body;
    /** @param {MouseEvent} e */
    const onClick = (e) => {
      const el = /** @type {Element | null} */ (e.target)?.closest?.(
        "a, button"
      );
      if (!el || !main.contains(el)) return;
      const section = el.closest("section");
      trackEvent("ms_click", {
        ms_page: page,
        label: (el.getAttribute("aria-label") || el.textContent || "")
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 80),
        href: el.getAttribute("href") || "",
        section:
          section?.id ||
          section?.getAttribute("aria-label") ||
          section?.querySelector("h1, h2")?.textContent?.trim().slice(0, 60) ||
          "",
      });
    };
    main.addEventListener("click", onClick);
    return () => main.removeEventListener("click", onClick);
  }, [page]);
  return null;
}
