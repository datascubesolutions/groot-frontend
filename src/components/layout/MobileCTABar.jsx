"use client";

import Link from "@/components/ui/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";

/** Pages that already are the booking step, or are not for visitors. */
const HIDDEN_ON = ["/contact", "/assessment", "/print", "/admin", "/auth"];

/**
 * Phones only: a slim "Book a Call" bar pinned to the bottom of the screen,
 * shown once the visitor has scrolled past the hero.
 */
export function MobileCTABar() {
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }

  return (
    <>
      {/* Room at the end of the page so the bar never covers the footer. */}
      <div className="h-20 bg-charcoal md:hidden" aria-hidden="true" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.25)] transition-transform duration-300 md:hidden ${
          visible ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        aria-hidden={!visible}
      >
        <Link
          href="/contact"
          tabIndex={visible ? 0 : -1}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-forest text-sm font-semibold text-white shadow-md transition-colors hover:bg-forest/90"
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          Book a 30-min call
        </Link>
      </div>
    </>
  );
}

export default MobileCTABar;
