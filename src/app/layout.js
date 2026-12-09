import ErrorBoundary from "@/components/errors/ErrorBoundary";
import { Navbar } from "@/components/layout";
import Footer from "@/components/sections/Footer";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import {
  OrganizationSchema,
  WebsiteSchema,
  SiteNavigationSchema,
} from "@/components/seo/StructuredData";
import { siteConfig } from "@/config/site.config";
import { METADATA } from "@/lib/constants";
import { env } from "@/lib/env";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./accessibility.css";
import "./globals.css";

// Variable font: one network request instead of multiple static weight files.
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: true,
});

export const metadata = {
  title: {
    default: METADATA.TITLE,
    template: `%s | ${siteConfig.name}`,
  },
  description: METADATA.DESCRIPTION,
  applicationName: siteConfig.name,
  category: "technology",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "data engineering",
    "AI solutions",
    "data analytics",
    "machine learning",
    "data platform",
    "business intelligence",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url),
  // No site-wide canonical: a root canonical of "/" is inherited by every page
  // that doesn't set its own, marking them as duplicates of the homepage.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url,
    siteName: siteConfig.name,
    title: METADATA.TITLE,
    description: METADATA.DESCRIPTION,
    images: [
      {
        url: siteConfig.assets.ogImagePath,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: METADATA.TITLE,
    description: METADATA.DESCRIPTION,
    images: [siteConfig.assets.ogImagePath],
    creator: "@grootanalytics",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/svg/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    title: siteConfig.name,
    statusBarStyle: "black-translucent",
    capable: true,
  },
  robots: {
    index: env.IS_PRODUCTION,
    follow: env.IS_PRODUCTION,
    googleBot: {
      index: env.IS_PRODUCTION,
      follow: env.IS_PRODUCTION,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

import { PublicLayoutWrapper } from "@/components/layout/PublicLayoutWrapper";
import DeferredGlobals from "@/components/layout/DeferredGlobals";
import MotionProvider from "@/components/layout/MotionProvider";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import ScrollTracker from "@/components/analytics/ScrollTracker";
import { Suspense } from "react";

/** @param {{ children: import("react").ReactNode }} props */
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <OrganizationSchema />
        <WebsiteSchema />
        <SiteNavigationSchema />
      </head>
      <body
        className={`${plusJakartaSans.variable} antialiased overflow-x-hidden relative min-w-[320px]`}
        suppressHydrationWarning
      >
        <Suspense fallback={null}>
          <GoogleAnalytics
            GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
          />
        </Suspense>
        <ScrollTracker />
        <ErrorBoundary>
          <MotionProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-forest"
            >
              Skip to main content
            </a>
            <div className="flex min-h-screen flex-col">
              <PublicLayoutWrapper>
                <Navbar />
              </PublicLayoutWrapper>

              <main
                id="main-content"
                tabIndex={-1}
                className="flex-1 outline-none"
              >
                {children}
              </main>

              <PublicLayoutWrapper>
                <Footer />
              </PublicLayoutWrapper>
              <MobileCTABar />
            </div>
          </MotionProvider>
        </ErrorBoundary>
        <DeferredGlobals />
      </body>
    </html>
  );
}
