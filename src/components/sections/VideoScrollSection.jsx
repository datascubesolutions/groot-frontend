// @ts-nocheck
"use client";

import {
  m as motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

export default function VideoScrollSection({ content }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const backgroundVideoUrl =
    content?.backgroundVideoUrl || "/video/homepage-hero.mp4";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const scrollScale = useTransform(scrollYProgress, [0, 1], [0.7, 1.12]);
  // Reduced-motion users get a still frame at full size instead of an
  // autoplaying, scroll-zooming video (WCAG 2.2.2 Pause, Stop, Hide).
  const prefersReducedMotion = useReducedMotion();
  const scale = prefersReducedMotion ? 1 : scrollScale;

  // IntersectionObserver: play/pause video when visible
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (prefersReducedMotion) {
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
      className="relative z-20 bg-background"
      style={{
        height: "calc(var(--fit-vh) + clamp(400px, 50vw, 800px))", // Shorter scroll distance on mobile
      }}
    >
      <div className="sticky top-0 flex h-[var(--fit-vh)] w-full items-center justify-center overflow-hidden pt-[5rem]">
        {/* Seamless transition grid pattern */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_right,hsl(var(--border)/0.08)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.08)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

        <motion.div
          className="relative z-10 transform-gpu rounded-3xl border border-border/50 bg-background p-3 shadow-xl will-change-transform md:rounded-[2rem] md:p-4"
          style={{
            scale,
            width: "90%",
            maxWidth: "1600px",
            height: "calc(var(--fit-vh) * 0.8)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* Inner video container */}
          <div
            className="h-full w-full overflow-hidden"
            style={{
              borderRadius: "18px",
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
            >
              <source src={backgroundVideoUrl} type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
