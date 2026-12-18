// @ts-nocheck
"use client";

import { m as motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const DEFAULT_VIDEO = "/video/homepage-hero.mp4";
const DEFAULT_POSTER = "/video/homepage-hero-poster-1280.webp";

/**
 * Whether the visitor turned on data saver or is on a 2G connection. There the
 * poster frame stands in for the video, which would otherwise stream several
 * megabytes. ("3g" is not used: Chrome reports it for many fast connections.)
 */
function prefersLightMedia() {
  if (typeof navigator === "undefined") return false;
  const c = navigator.connection;
  if (!c) return false;
  return Boolean(c.saveData) || /(^|-)2g$/.test(c.effectiveType || "");
}

export default function VideoScrollSection({ content }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const backgroundVideoUrl = content?.backgroundVideoUrl || DEFAULT_VIDEO;
  // The poster frame only matches the bundled video; a CMS-supplied video
  // starts on its own first frame instead.
  const usesDefaultVideo = backgroundVideoUrl === DEFAULT_VIDEO;

  // Phones get an inline 16:9 frame, so it zooms gently while it crosses the
  // screen; desktop zooms over the sticky stage's scroll runway.
  const isSmallScreen = useMediaQuery("(max-width: 767px)");
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isSmallScreen
      ? ["start end", "end start"]
      : ["start start", "end end"],
  });
  const scrollScale = useTransform(
    scrollYProgress,
    [0, 1],
    isSmallScreen ? [0.92, 1.06] : [0.7, 1.12]
  );
  // Reduced-motion users get a still frame at full size instead of an
  // autoplaying, scroll-zooming video (WCAG 2.2.2 Pause, Stop, Hide).
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );
  const scale = prefersReducedMotion ? 1 : scrollScale;

  // IntersectionObserver: play/pause video when visible
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (prefersReducedMotion || prefersLightMedia()) {
            // Load enough to paint the first frame, but never play.
            if (video.preload === "none") video.preload = "metadata";
            video.pause();
          } else {
            video.play().catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      // Desktop: a sticky stage with scroll runway for the zoom. Phones: the
      // 16:9 clip sits inline, without a full-screen stage around it.
      className="relative z-20 bg-background py-10 md:h-[calc(var(--fit-vh)+clamp(240px,32vw,520px))] md:py-0"
    >
      <div className="relative flex w-full items-center justify-center overflow-hidden md:sticky md:top-0 md:h-[var(--fit-vh)] md:pt-[5rem]">
        {/* Seamless transition grid pattern */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_right,hsl(var(--border)/0.08)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.08)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

        <motion.div
          // Remount when the preference is known, so the frame drops the scroll
          // scale it was first rendered with.
          key={prefersReducedMotion ? "still" : "zoom"}
          className="relative z-10 aspect-video transform-gpu rounded-3xl border border-border/50 bg-background p-2 shadow-xl will-change-transform sm:p-3 md:aspect-auto md:h-[calc(var(--fit-vh)*0.8)] md:rounded-[2rem] md:p-4"
          style={{
            scale,
            width: "90%",
            maxWidth: "1600px",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* Inner video container */}
          <div
            className="h-full w-full overflow-hidden"
            style={{
              borderRadius: "clamp(14px, 2vw, 18px)",
            }}
          >
            <video
              ref={videoRef}
              className="block h-full w-full object-cover"
              style={{
                pointerEvents: "none",
              }}
              muted
              loop
              playsInline
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              preload="none"
              poster={usesDefaultVideo ? DEFAULT_POSTER : undefined}
              aria-hidden="true"
            >
              <source src={backgroundVideoUrl} type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
