// @ts-nocheck
"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { memo, useCallback, useEffect, useRef, useState } from "react";

// ── Static config objects (hoisted outside component to avoid re-creation) ──

const baseOptions = {
  // Slow-moving dots look the same at 30 frames a second for half the work.
  // `smooth` must stay off: it makes the engine ignore this limit.
  fpsLimit: 30,
  detectRetina: false,
  fullScreen: {
    enable: false,
    zIndex: 0,
  },
  smooth: false,
  reduceDuplicates: true,
  pauseOnBlur: true,
  // The engine's own off-screen pause watches its interactivity element, which
  // is not our wrapper, so it never fired. SideParticlesInner does it instead.
  pauseOnOutsideViewport: false,
  background: {
    color: { value: "transparent" },
  },
};

const chaoticOptions = {
  ...baseOptions,
  particles: {
    color: { value: "#1D9278" },
    links: {
      color: "#10b981",
      distance: 130,
      enable: true,
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 3,
      direction: "none",
      random: true,
      straight: false,
      outModes: { default: "bounce" },
    },
    number: {
      value: 80,
      density: { enable: true, width: 400, height: 1000 },
    },
    opacity: { value: 0.9 },
    shape: { type: "circle" },
    size: { value: { min: 2, max: 4 } },
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "grab",
      },
      resize: { enable: true, delay: 0.5 },
    },
    modes: {
      grab: {
        distance: 140,
        links: { opacity: 1, color: "#32d0b1" },
      },
    },
  },
};

const structuredOptions = {
  ...baseOptions,
  particles: {
    color: { value: "#1D9278" },
    links: {
      color: "#10b981",
      distance: 130,
      enable: true,
      opacity: 0.4,
      width: 0.8,
    },
    move: {
      enable: true,
      speed: 2,
      direction: "top",
      random: false,
      straight: false,
      outModes: { default: "out" },
    },
    number: {
      value: 80,
      density: { enable: true, width: 400, height: 1000 },
    },
    opacity: { value: 0.9 },
    shape: { type: "circle" },
    size: { value: { min: 2, max: 4 } },
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "grab",
      },
      resize: { enable: true, delay: 0.5 },
    },
    modes: {
      grab: {
        distance: 140,
        links: { opacity: 1, color: "#32d0b1" },
      },
    },
  },
};

const optionsMap = {
  chaotic: chaoticOptions,
  structured: structuredOptions,
};

// ── Component ──

function SideParticlesInner({ side = "left", variant = "chaotic" }) {
  const [init, setInit] = useState(false);
  const wrapperRef = useRef(null);
  const [container, setContainer] = useState(null);
  const handleLoaded = useCallback(async (loaded) => {
    setContainer(loaded ?? null);
  }, []);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  // Respect the OS "reduce motion" setting; unchanged for everyone else.
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );
  const enabled = isDesktop && !prefersReducedMotion;

  // Only load the particle engine on desktop
  useEffect(() => {
    if (!enabled) return;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, [enabled]);

  // Stop drawing while scrolled out of view, so the dots never compete with
  // scrolling further down the page.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!container || !el || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (container.destroyed) return;
      if (!entry.isIntersecting) container.pause();
      // play() on a running container would start a second draw loop.
      else if (!container.animationStatus) container.play();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [container]);

  // Don't render anything on mobile/tablet or with reduced motion
  if (!enabled || !init) {
    return null;
  }

  const options = optionsMap[variant] || chaoticOptions;

  return (
    <div
      ref={wrapperRef}
      className={`pointer-events-none absolute top-0 z-[1] h-full ${
        side === "left" ? "left-0" : "right-0"
      }`}
      style={{
        width: "40%",
        maxWidth: "600px",
        contain: "strict",
        maskImage:
          side === "left"
            ? "linear-gradient(to right, black 0%, black 70%, transparent 100%)"
            : "linear-gradient(to left, black 0%, black 70%, transparent 100%)",
        WebkitMaskImage:
          side === "left"
            ? "linear-gradient(to right, black 0%, black 70%, transparent 100%)"
            : "linear-gradient(to left, black 0%, black 70%, transparent 100%)",
        willChange: "transform",
        transform: "translateZ(0)",
      }}
    >
      <Particles
        id={`tsparticles-${side}`}
        options={options}
        particlesLoaded={handleLoaded}
        className="h-full w-full"
      />
    </div>
  );
}

export const SideParticles = memo(SideParticlesInner);
