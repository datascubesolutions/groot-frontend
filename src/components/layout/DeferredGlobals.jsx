"use client";

/**
 * Site-wide widgets that are never part of the first paint, loaded after
 * hydration so they stay out of every page's critical JavaScript:
 *
 * - CookieConsent renders nothing on the server and only appears 800ms after
 *   mount, so loading it lazily is visually identical.
 * - Toaster (sonner) only shows toasts fired by user actions (forms, login,
 *   admin), which always happen after it has mounted.
 *
 * Imported directly (not via the "@/components/ui" barrel) so the rest of the
 * UI kit isn't pulled into the shared bundle.
 */
import dynamic from "next/dynamic";

const CookieConsent = dynamic(() => import("@/components/ui/CookieConsent"), {
  ssr: false,
});

const Toaster = dynamic(() => import("sonner").then((m) => m.Toaster), {
  ssr: false,
});

export default function DeferredGlobals() {
  return (
    <>
      <Toaster position="top-right" richColors theme="dark" />
      <CookieConsent />
    </>
  );
}
