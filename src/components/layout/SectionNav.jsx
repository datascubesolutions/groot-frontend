"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ListTree, X } from "lucide-react";

/** @param {string} text */
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

/**
 * "On this page" menu for long pages: a floating button (tablet and up) that
 * lists the page's section headings, marks the one in view and jumps to any
 * of them. Built from the h2 headings inside <main>, so pages need no changes.
 */
export function SectionNav() {
  const pathname = usePathname();
  const [sections, setSections] = useState(
    /** @type {{ id: string, label: string }[]} */ ([])
  );
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef(/** @type {HTMLDivElement | null} */ (null));

  // Collect the headings once the page has rendered.
  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main) return;
    const used = new Set();
    const found = [...main.querySelectorAll("h2")]
      .filter((h) => h.offsetParent !== null && h.textContent?.trim())
      .map((h) => {
        const label = (h.innerText || h.textContent || "")
          .replace(/\s+/g, " ")
          .trim();
        if (!h.id) {
          let id = slugify(label) || "section";
          while (used.has(id) || document.getElementById(id)) id += "-x";
          h.id = id;
        }
        used.add(h.id);
        return { id: h.id, label, el: h };
      });
    setSections(found.map(({ id, label }) => ({ id, label })));
    setOpen(false);

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (inView[0]) setActive(inView[0].target.id);
      },
      { rootMargin: "-15% 0px -60% 0px" }
    );
    found.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, [pathname]);

  // Show the button once the visitor is past the hero.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape or a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (/** @type {KeyboardEvent} */ e) =>
      e.key === "Escape" && setOpen(false);
    const onClick = (/** @type {MouseEvent} */ e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(/** @type {Node} */ (e.target))
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  if (sections.length < 3) return null;

  const activeLabel = sections.find((s) => s.id === active)?.label;

  return (
    <div
      ref={panelRef}
      className={`fixed bottom-6 right-6 z-40 hidden transition-all duration-300 md:block ${
        visible || open
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {open && (
        <nav
          id="section-nav-panel"
          aria-label="On this page"
          className="absolute bottom-14 right-0 max-h-[60vh] w-72 overflow-y-auto rounded-2xl border border-border bg-card p-2 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45)]"
        >
          <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            On this page
          </p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={s.id === active ? "location" : undefined}
                  className={`block rounded-xl px-3 py-2 text-sm leading-snug transition-colors ${
                    s.id === active
                      ? "bg-forest/10 font-semibold text-forest"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="section-nav-panel"
        tabIndex={visible || open ? 0 : -1}
        className="flex h-11 max-w-[18rem] items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-lg transition-colors hover:bg-muted"
      >
        {open ? (
          <X className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <ListTree
            className="h-4 w-4 shrink-0 text-forest"
            aria-hidden="true"
          />
        )}
        <span className="truncate">
          {open ? "Close" : activeLabel || "On this page"}
        </span>
      </button>
    </div>
  );
}

export default SectionNav;
