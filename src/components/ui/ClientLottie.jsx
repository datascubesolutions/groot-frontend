// @ts-nocheck
"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

/**
 * Lottie player that only animates while it can actually be seen.
 *
 * lottie-web re-renders every SVG frame even when its container is
 * display:none (e.g. the desktop/mobile copies on /contact) or scrolled off
 * screen, which was the single biggest CPU cost on those pages. We observe
 * Lottie's own container (no extra wrapper element, so layout is unchanged)
 * and pause while it isn't visible, resuming when it is.
 */
export default function ClientLottie({
  animationData,
  className,
  loop = true,
  autoplay = true,
}) {
  const lottieRef = useRef(null);
  const [container, setContainer] = useState(null);

  useEffect(() => {
    if (!container || !autoplay || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      const player = lottieRef.current;
      if (!player) return;
      if (entry.isIntersecting) player.play();
      else player.pause();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [container, autoplay]);

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animationData}
      className={className}
      loop={loop}
      autoplay={autoplay}
      onDOMLoaded={() =>
        setContainer(lottieRef.current?.animationContainerRef?.current ?? null)
      }
    />
  );
}
