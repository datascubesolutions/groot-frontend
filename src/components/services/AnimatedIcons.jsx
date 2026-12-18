// @ts-nocheck
"use client";

/*
 * Animated line icons for the service pages — custom-drawn SVG + framer-motion,
 * so they match the brand exactly and weigh almost nothing (no Lottie files).
 *
 * Each icon animates only while on screen, loops gently with pauses, and is
 * static for visitors who prefer reduced motion. Stroke colour comes from
 * `currentColor`, so they sit inside the existing coloured icon blocks.
 */

import { m as motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

/** Shared wrapper: in-view detection + reduced-motion switch. */
function useAnim() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-40px" });
  const reduce = useReducedMotion();
  return { ref, on: inView && !reduce, reduce };
}

const loop = (duration, repeatDelay = 1.4, extra = {}) => ({
  duration,
  repeat: Infinity,
  repeatDelay,
  ease: "easeInOut",
  ...extra,
});

/** Off screen: settle once. With loop() here the icons never stopped. */
const REST = { duration: 0.2 };

function Svg({ children, svgRef, className = "h-7 w-7" }) {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      {...STROKE}
    >
      {children}
    </svg>
  );
}

/* ─── Problems ─────────────────────────────────────────────────────────── */

/** Shield with an exclamation that pulses: a security gap. */
export function ShieldAlertAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
      <motion.g
        animate={on ? { scale: [1, 1.18, 1], opacity: [1, 0.55, 1] } : {}}
        transition={on ? loop(1.1, 0.9) : REST}
        style={{ transformOrigin: "12px 12px" }}
      >
        <path d="M12 8v4.5" />
        <circle cx="12" cy="15.6" r="0.6" fill="currentColor" />
      </motion.g>
    </Svg>
  );
}

/** Chat bubble whose "?" wobbles: a confident but made-up answer. */
export function HallucinationAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      <path d="M4 5h16v11H9l-4 3.5V16H4z" />
      <motion.g
        animate={on ? { rotate: [0, -14, 12, -6, 0] } : {}}
        transition={on ? loop(1.2, 1.2) : REST}
        style={{ transformOrigin: "12px 10.5px" }}
      >
        <path d="M10 8.6a2 2 0 1 1 2.8 1.8c-.6.3-.8.6-.8 1.2" />
        <circle cx="12" cy="13.6" r="0.55" fill="currentColor" />
      </motion.g>
    </Svg>
  );
}

/** Plug pulling away from its socket: AI that's not connected to work. */
export function UnpluggedAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      {/* socket */}
      <path d="M14 7h3a4 4 0 0 1 0 8h-3z" />
      <path d="M21 11h1.5" />
      {/* plug */}
      <motion.g
        animate={on ? { x: [0, -3, -3, 0] } : {}}
        transition={on ? loop(1.8, 0.8, { times: [0, 0.3, 0.7, 1] }) : REST}
      >
        <path d="M11 8H8a3 3 0 0 0 0 6h3z" />
        <path d="M11 9.5h2M11 12.5h2" />
        <path d="M5 11H1.5" />
      </motion.g>
      {/* spark gap */}
      <motion.path
        d="M12.4 4.5l.6 1.5M12.4 17.5l.6-1.5"
        animate={on ? { opacity: [0, 0, 1, 0] } : { opacity: 0 }}
        transition={on ? loop(1.8, 0.8, { times: [0, 0.3, 0.5, 0.7] }) : REST}
      />
    </Svg>
  );
}

/* ─── Pillars ──────────────────────────────────────────────────────────── */

/** Magnifier sweeping across a document: retrieval (RAG). */
export function DocSearchAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      <path d="M6 3h8l4 4v6" />
      <path d="M14 3v4h4" />
      <path d="M6 3v18h6" />
      <path d="M9 9h5M9 12h3" />
      <motion.g
        animate={on ? { x: [0, -4, 0], y: [0, -3, 0] } : {}}
        transition={on ? loop(2.2, 0.6) : REST}
      >
        <circle cx="16.5" cy="17" r="3" />
        <path d="M18.7 19.2L21 21.5" />
      </motion.g>
    </Svg>
  );
}

/** Padlock whose shackle snaps shut: permissions locked down before Copilot. */
export function LockAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <motion.path
        d="M8 11V8a4 4 0 0 1 8 0v3"
        animate={on ? { y: [-3, -3, 0, 0] } : { y: 0 }}
        transition={on ? loop(1.6, 1, { times: [0, 0.35, 0.55, 1] }) : REST}
      />
      <motion.circle
        cx="12"
        cy="16"
        r="1.1"
        fill="currentColor"
        animate={on ? { scale: [1, 1, 1.6, 1] } : {}}
        transition={on ? loop(1.6, 1, { times: [0, 0.5, 0.65, 0.85] }) : REST}
        style={{ transformOrigin: "12px 16px" }}
      />
    </Svg>
  );
}

/** Server stack with status lights blinking in turn: private-cloud hosting. */
export function ServerAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      {[3, 9.5, 16].map((y, i) => (
        <g key={y}>
          <rect x="3.5" y={y} width="17" height="5" rx="1.2" />
          <path d={`M12 ${y + 2.5}h5`} />
          <motion.circle
            cx="7"
            cy={y + 2.5}
            r="0.9"
            fill="currentColor"
            animate={on ? { opacity: [0.25, 1, 0.25] } : { opacity: 1 }}
            transition={on ? loop(0.9, 0.3, { delay: i * 0.3 }) : REST}
          />
        </g>
      ))}
    </Svg>
  );
}

/** Lightbulb glowing on: teams learning to use AI well. */
export function BulbAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      <path d="M9 17.5h6M10 21h4" />
      <path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.7.6-1 1.4-1 2.2V17.5h-5v-.8c0-.8-.3-1.6-1-2.2z" />
      <motion.g
        animate={
          on ? { opacity: [0, 1, 0], scale: [0.8, 1, 0.8] } : { opacity: 0 }
        }
        transition={on ? loop(1.6, 0.8) : REST}
        style={{ transformOrigin: "12px 9px" }}
      >
        <path d="M12 1v1.2M4.6 3.9l.9.9M19.4 3.9l-.9.9M2 10h1.2M22 10h-1.2" />
      </motion.g>
    </Svg>
  );
}

/* ─── Approach steps ───────────────────────────────────────────────────── */

/** Shield drawing itself, then a check: secure the foundation. */
export function ShieldCheckAnim({ className }) {
  const { ref, on, reduce } = useAnim();
  const draw = reduce
    ? {}
    : {
        initial: { pathLength: 0 },
        animate: on ? { pathLength: [0, 1, 1] } : { pathLength: 1 },
      };
  return (
    <Svg svgRef={ref} className={className}>
      <motion.path
        d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"
        {...draw}
        transition={on ? loop(2.4, 1, { times: [0, 0.5, 1] }) : REST}
      />
      <motion.path
        d="M8.8 12.2l2.2 2.2 4.2-4.4"
        initial={reduce ? undefined : { pathLength: 0 }}
        animate={on ? { pathLength: [0, 0, 1, 1] } : { pathLength: 1 }}
        transition={on ? loop(2.4, 1, { times: [0, 0.5, 0.7, 1] }) : REST}
      />
    </Svg>
  );
}

/** Database with data dropping in: grounding models in your data. */
export function DatabaseFlowAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      <ellipse cx="12" cy="9" rx="7" ry="2.6" />
      <path d="M5 9v9c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V9" />
      <path d="M5 13.5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" />
      <motion.circle
        cx="12"
        r="1"
        fill="currentColor"
        animate={
          on ? { cy: [-1, 7], opacity: [0, 1, 0] } : { cy: 3, opacity: 0 }
        }
        transition={on ? loop(1, 0.4) : REST}
      />
    </Svg>
  );
}

/** Rocket bobbing with a flickering exhaust: shipping to production. */
export function RocketAnim({ className }) {
  const { ref, on } = useAnim();
  return (
    <Svg svgRef={ref} className={className}>
      <motion.g
        animate={on ? { y: [0, -1.5, 0] } : {}}
        transition={on ? loop(1.4, 0.2) : REST}
      >
        <path d="M12 2.5c3 2 4.5 5.2 4.5 9V16h-9v-4.5c0-3.8 1.5-7 4.5-9z" />
        <circle cx="12" cy="9.5" r="1.7" />
        <path d="M7.5 13l-2.5 2.5V18h2.5M16.5 13l2.5 2.5V18h-2.5" />
      </motion.g>
      <motion.path
        d="M10.5 18.5L12 22l1.5-3.5"
        animate={on ? { opacity: [1, 0.3, 1], scaleY: [1, 0.6, 1] } : {}}
        transition={on ? loop(0.35, 0) : REST}
        style={{ transformOrigin: "12px 18.5px" }}
      />
    </Svg>
  );
}
