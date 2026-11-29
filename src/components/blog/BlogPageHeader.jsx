// @ts-nocheck
"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ClientLottie = dynamic(() => import("@/components/ui/ClientLottie"), {
  ssr: false,
});

export function BlogPageHeader() {
  // The animation (~430KB JSON) is only shown on large screens, so load it
  // on demand instead of bundling it into the page for every visitor.
  const [blogAnimation, setBlogAnimation] = useState(null);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 960px)");
    let cancelled = false;
    const load = () => {
      if (!mql.matches) return;
      mql.removeEventListener("change", load);
      import("@/lottie/blog.json").then((mod) => {
        if (!cancelled) setBlogAnimation(mod.default);
      });
    };
    load();
    mql.addEventListener("change", load);
    return () => {
      cancelled = true;
      mql.removeEventListener("change", load);
    };
  }, []);

  return (
    <header className="relative w-full overflow-hidden pb-5 pt-24 md:pb-6 md:pt-[104px] lg-short:pb-3 lg-short:pt-[92px]">
      {/* Subtle Gradient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/3 translate-x-1/3 rounded-full bg-primary/5 opacity-60 mix-blend-screen blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/3 translate-y-1/3 rounded-full bg-secondary/5 opacity-40 mix-blend-screen blur-[90px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="container relative z-10 mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12"
      >
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div className="w-full">
            <span className="mb-3 inline-block rounded-full border lg-short:mb-2 border-forest/30 bg-forest/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-forest">
              The Groot Blog
            </span>
            <h1 className="mb-3 text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,3.6vw,3.25rem)] lg-short:mb-2 lg-short:text-[2.4rem]">
              Insights for the <br className="hidden sm:block lg:hidden" />
              <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
                Data-Driven Future
              </span>
            </h1>

            <p className="max-w-3xl text-base font-light leading-relaxed text-muted-foreground md:text-lg lg-short:text-base">
              Expert perspectives on modern data stacks, AI engineering, and
              strategies shaping the next generation of enterprise intelligence.
            </p>
          </div>

          {/* Lottie Animation */}
          <div className="hidden items-center justify-end lg:flex lg-short:hidden">
            <div className="relative aspect-square w-[170px] xl:w-[190px]">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent opacity-30 blur-[80px]" />
              {blogAnimation && (
                <ClientLottie
                  animationData={blogAnimation}
                  className="relative z-10 h-full w-full"
                />
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
