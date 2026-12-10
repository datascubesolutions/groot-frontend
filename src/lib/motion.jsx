// @ts-nocheck -- Proxy-based wrapper over framer-motion; typed at use sites.
"use client";

/**
 * Site-wide animation policy. Every public component imports framer-motion
 * through this module (`import { m as motion } from "@/lib/motion"`), so the
 * rules below apply everywhere without touching each component.
 *
 * Why: content must never sit hidden while the reader is looking at it.
 *
 * 1. First page load (hydration): animated elements render visible in the
 *    server HTML, so first-screen content shows at first paint instead of
 *    waiting for JavaScript. Scroll-reveal elements that are below the fold
 *    are hidden right after hydration (off-screen, so it is never seen) and
 *    then revealed as usual when scrolled to.
 * 2. Scroll reveals (`whileInView`) start just before the element enters the
 *    screen and run quickly: delays, durations, staggers and slide distance
 *    are capped. Long, chained delays were the "lag" readers felt.
 * 3. Entrance animations of HTML elements (heroes after client-side
 *    navigation) get the same, slightly looser caps.
 *
 * Left untouched: looping animations (`repeat`), SVG choreography (paths,
 * groups, circles: e.g. the hero logo assembly), springs without a duration,
 * and any element given `keepTiming`.
 */

import { m as baseM, motion as baseMotion } from "framer-motion";
import {
  createElement,
  forwardRef,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";

export * from "framer-motion";

/* ---------------------------------- policy --------------------------------- */

// Reveal a little before the element reaches the screen.
const REVEAL_MARGIN = "0px 0px 20% 0px";

const REVEAL = {
  delayScale: 0.3,
  maxDelay: 0.12,
  maxDuration: 0.4,
  maxStagger: 0.05,
  maxDelayChildren: 0.1,
  maxOffset: 20,
};
const ENTRANCE = {
  delayScale: 0.4,
  maxDelay: 0.3,
  maxDuration: 0.6,
  maxStagger: 0.06,
  maxDelayChildren: 0.15,
  maxOffset: 24,
};

const SVG_TAGS = new Set([
  "svg",
  "g",
  "path",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "rect",
  "text",
  "tspan",
  "stop",
  "linearGradient",
  "radialGradient",
  "defs",
  "mask",
  "clipPath",
  "use",
  "foreignObject",
  "pattern",
  "symbol",
]);

const TIMING_KEYS = new Set([
  "delay",
  "duration",
  "staggerChildren",
  "delayChildren",
  "repeat",
  "type",
  "ease",
  "when",
  "staggerDirection",
  "repeatType",
  "repeatDelay",
  "times",
  "bounce",
  "stiffness",
  "damping",
  "mass",
  "velocity",
  "restDelta",
  "restSpeed",
  "visualDuration",
]);

const clampOffset = (v) =>
  Math.abs(v) > REVEAL.maxOffset ? Math.sign(v) * REVEAL.maxOffset : v;

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

/** Clamp one transition object (and any per-property transitions inside it). */
function clampTransition(t, p) {
  if (!isObj(t)) return t;
  if (t.repeat) return t; // loops keep their pacing
  const out = { ...t };
  if (typeof out.delay === "number" && out.delay > 0) {
    out.delay = Math.min(out.delay * p.delayScale, p.maxDelay);
  }
  if (typeof out.duration === "number") {
    out.duration = Math.min(out.duration, p.maxDuration);
  }
  if (typeof out.staggerChildren === "number") {
    out.staggerChildren = Math.min(out.staggerChildren, p.maxStagger);
  }
  if (typeof out.delayChildren === "number" && out.delayChildren > 0) {
    out.delayChildren = Math.min(
      out.delayChildren * p.delayScale,
      p.maxDelayChildren
    );
  }
  for (const k of Object.keys(out)) {
    if (!TIMING_KEYS.has(k) && isObj(out[k]))
      out[k] = clampTransition(out[k], p);
  }
  return out;
}

/** Clamp the transition embedded in a target, and shrink large slide offsets. */
function clampTarget(target, p, shrinkOffsets) {
  if (!isObj(target)) return target; // variant label / array / function
  const out = { ...target };
  if (out.transition) out.transition = clampTransition(out.transition, p);
  if (shrinkOffsets) {
    for (const k of ["x", "y"]) {
      if (typeof out[k] === "number" && Math.abs(out[k]) > p.maxOffset) {
        out[k] = Math.sign(out[k]) * p.maxOffset;
      }
    }
  }
  return out;
}

function clampVariants(variants, p) {
  if (!isObj(variants)) return variants;
  const out = {};
  for (const [name, v] of Object.entries(variants)) {
    if (typeof v === "function") {
      out[name] = (...args) => clampTarget(v(...args), p, true);
    } else {
      out[name] = clampTarget(v, p, true);
    }
  }
  return out;
}

/** Resolve an `initial` (object or variant label) to a concrete target. */
function resolveTarget(value, variants, custom) {
  if (isObj(value)) return value;
  if (typeof value === "string" && isObj(variants)) {
    const v = variants[value];
    return typeof v === "function" ? v(custom) : v;
  }
  return undefined;
}

function hasHiddenStart(initial, variants, custom) {
  const t = resolveTarget(initial, variants, custom);
  return isObj(t) && t.opacity === 0;
}

/* --------------------------------- wrapper --------------------------------- */

const noopSubscribe = () => () => {};
/** True while this component is hydrating server HTML, false for client mounts. */
const useIsHydrating = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => false,
    () => true
  );

function wrap(Base, tag) {
  const isSvg = SVG_TAGS.has(tag);

  const Wrapped = forwardRef(function PolicyMotion(
    { keepTiming, ...props },
    forwardedRef
  ) {
    const hydrating = useIsHydrating();
    const localRef = useRef(null);
    const isReveal = props.whileInView !== undefined;
    const managed = !keepTiming && !isSvg;

    // Server HTML renders reveal elements visible. Right after hydration, one
    // that is below the fold gets its hidden starting style written straight
    // onto the element (before paint, off-screen, so it is never seen). When
    // it is scrolled to, framer reads those values from the DOM and animates
    // to the visible state. Only properties the reveal animates are touched,
    // so nothing can be left hidden. On-screen ones simply stay visible.
    const wasHydrated = useRef(hydrating);
    useLayoutEffect(() => {
      if (!managed || !isReveal || !wasHydrated.current) return;
      const el = localRef.current;
      if (!el || el.getBoundingClientRect().top <= window.innerHeight * 1.2) {
        return;
      }
      const start = resolveTarget(props.initial, props.variants, props.custom);
      const target = resolveTarget(
        props.whileInView,
        props.variants,
        props.custom
      );
      if (!isObj(start) || !isObj(target)) return;
      const has = (k) => typeof start[k] === "number" && k in target;
      if (has("opacity")) el.style.opacity = String(start.opacity);
      const t = [];
      if (has("x")) t.push(`translateX(${clampOffset(start.x)}px)`);
      if (has("y")) t.push(`translateY(${clampOffset(start.y)}px)`);
      if (has("scale")) t.push(`scale(${start.scale})`);
      if (t.length) el.style.transform = t.join(" ");
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const setRef = (node) => {
      localRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    if (!managed) {
      return createElement(Base, { ...props, ref: forwardedRef });
    }

    const next = { ...props, ref: setRef };

    if (isReveal) {
      next.viewport = {
        ...(isObj(props.viewport) ? props.viewport : {}),
        once: props.viewport?.once ?? true,
        margin: REVEAL_MARGIN,
        amount: "some",
      };
      if (props.transition)
        next.transition = clampTransition(props.transition, REVEAL);
      if (props.variants) next.variants = clampVariants(props.variants, REVEAL);
      if (isObj(props.initial))
        next.initial = clampTarget(props.initial, REVEAL, true);
      if (isObj(props.whileInView))
        next.whileInView = clampTarget(props.whileInView, REVEAL, false);
      if (hydrating || wasHydrated.current) {
        // Server HTML and the hydration render show the element as visible.
        next.initial = false;
      }
      return createElement(Base, next);
    }

    // Entrance (mount) animations of HTML elements.
    const hasEntrance =
      props.initial !== undefined &&
      props.initial !== false &&
      props.animate !== undefined;
    if (hasEntrance) {
      if (hydrating) {
        // First paint shows the final state (no hidden or off-screen hero
        // waiting on JavaScript); framer then simply holds `animate`.
        next.initial = false;
      }
      if (
        hasHiddenStart(props.initial, props.variants, props.custom) ||
        hydrating
      ) {
        if (props.transition)
          next.transition = clampTransition(props.transition, ENTRANCE);
        if (props.variants)
          next.variants = clampVariants(props.variants, ENTRANCE);
        if (isObj(props.animate))
          next.animate = clampTarget(props.animate, ENTRANCE, false);
      }
    }
    return createElement(Base, next);
  });
  Wrapped.displayName = `PolicyMotion(${String(tag)})`;
  return Wrapped;
}

function makeProxy(base) {
  // e.g. a test that mocks framer-motion without `m`/`motion`.
  if (!base) return base;
  const cache = new Map();
  return new Proxy(base, {
    get(target, key) {
      if (typeof key !== "string") return Reflect.get(target, key);
      if (!cache.has(key)) cache.set(key, wrap(target[key], key));
      return cache.get(key);
    },
  });
}

export const m = makeProxy(baseM);
export const motion = makeProxy(baseMotion);
