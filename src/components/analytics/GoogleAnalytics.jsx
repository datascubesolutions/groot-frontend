"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { afterScroll } from "@/lib/afterScroll";
import { pageview } from "@/lib/analytics";

/** @param {{ GA_MEASUREMENT_ID?: string }} props */
export default function GoogleAnalytics({ GA_MEASUREMENT_ID }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // The inline gtag("config") below already records the landing page view;
  // only client-side navigations after that need an explicit page view.
  const isFirstView = useRef(true);
  // Starting gtag.js is the longest single block of work on most pages, so it
  // is downloaded first and started only in a pause in scrolling. Page views
  // and events are queued in dataLayer until then, and sent when it starts.
  const [loadTag, setLoadTag] = useState(false);
  const tagUrl = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    let cancel = () => {};
    const start = () => {
      cancel = afterScroll(() => setLoadTag(true));
    };
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "script";
    link.href = tagUrl;
    link.onload = start;
    link.onerror = start;
    document.head.appendChild(link);
    return () => {
      link.onload = null;
      link.onerror = null;
      cancel();
    };
  }, [GA_MEASUREMENT_ID, tagUrl]);

  useEffect(() => {
    if (isFirstView.current) {
      isFirstView.current = false;
      return;
    }
    if (pathname && GA_MEASUREMENT_ID) {
      const url =
        pathname +
        (searchParams?.toString() ? `?${searchParams.toString()}` : "");
      pageview(url, GA_MEASUREMENT_ID);
    }
  }, [pathname, searchParams, GA_MEASUREMENT_ID]);

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      {loadTag && <Script strategy="afterInteractive" src={tagUrl} />}
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}

            // Check if consent is already configured, otherwise set default
            if (!localStorage.getItem("cookieConsent")) {
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied',
                'personalization_storage': 'denied',
                'functionality_storage': 'granted',
                'security_storage': 'granted',
                'wait_for_update': 500
              });
            } else {
              try {
                const prefs = JSON.parse(localStorage.getItem("cookiePreferences") || '{}');
                gtag('consent', 'default', {
                  'analytics_storage': prefs.performance ? 'granted' : 'denied',
                  'ad_storage': prefs.advertising ? 'granted' : 'denied',
                  'ad_user_data': prefs.advertising ? 'granted' : 'denied',
                  'ad_personalization': prefs.advertising ? 'granted' : 'denied',
                  'personalization_storage': prefs.functional ? 'granted' : 'denied',
                  'functionality_storage': 'granted',
                  'security_storage': 'granted'
                });
              } catch(e) {
                gtag('consent', 'default', {
                  'analytics_storage': 'denied',
                  'ad_storage': 'denied',
                });
              }
            }

            gtag('js', new Date());

            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
