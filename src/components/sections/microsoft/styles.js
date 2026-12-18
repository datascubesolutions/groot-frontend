// Shared design tokens for the Microsoft solution pages.
// One accent (Microsoft blue), slate neutrals, emerald only for outcomes.
// Every section uses the same rhythm: the same vertical padding and the same
// header pattern (eyebrow → H2 → lead).

export const BLUE = "#0067B8";

/**
 * Section shell. Height follows the content with one consistent rhythm of
 * vertical padding (no forced full-viewport height, which left large empty
 * bands above and below shorter sections on tall screens).
 */
export const SECTION =
  "relative flex w-full flex-col py-16 font-sans md:py-20 lg:py-24 lg-short:py-14";

export const CONTAINER =
  "container relative z-10 mx-auto w-full max-w-[1280px] px-6";

export const EYEBROW =
  "mb-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#005A9E] before:h-[2px] before:w-5 before:rounded-full before:bg-gradient-to-r before:from-[#0067B8] before:to-sky-400 before:content-[''] lg-short:mb-2";

export const H2 =
  "text-[1.625rem] font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.5rem] lg-short:text-[2.1rem]";

export const LEAD =
  "mt-4 text-[17px] leading-[1.6] text-slate-700 lg:text-xl lg-short:mt-2 lg-short:text-[1.05rem]";

/** Section surfaces: two cool tints that alternate down the page, so white
 *  cards always sit on a tinted ground (never white on white). */
export const SURFACE = "bg-[#F2F5F9]";
export const SURFACE_ALT = "bg-[#E7EDF4]";

/** Standard card: white, hairline border, soft shadow, no hover lift. */
export const CARD =
  "rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.10)]";

/** Card that responds to hover: lifts slightly, deepens its shadow, warms its border. */
export const CARD_HOVER =
  "transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-[#0067B8]/25 hover:shadow-[0_2px_4px_rgba(15,23,42,0.04),0_22px_44px_-18px_rgba(0,103,184,0.28)] motion-reduce:transform-none";

export const BTN_PRIMARY =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#0F6CBD] to-[#005A9E] px-4 py-2 text-center text-sm leading-snug sm:px-6 sm:text-[15px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_8px_20px_-8px_rgba(0,103,184,0.65)] transition-[transform,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_14px_28px_-10px_rgba(0,103,184,0.75)] hover:brightness-105 active:translate-y-0 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067B8] focus-visible:ring-offset-2";

export const BTN_SECONDARY =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-center text-sm leading-snug sm:px-6 sm:text-[15px] font-semibold text-slate-800 shadow-sm transition-[transform,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#0067B8]/50 hover:text-[#0067B8] hover:shadow-md active:translate-y-0 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067B8] focus-visible:ring-offset-2";

/** Hero buttons (shared by every Microsoft hero). */
export const HERO_BTN_PRIMARY =
  "h-12 rounded-xl bg-gradient-to-b from-[#0F6CBD] to-[#005A9E] px-6 text-[15px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_10px_24px_-8px_rgba(0,103,184,0.7)] transition-[transform,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_16px_32px_-10px_rgba(0,103,184,0.8)] motion-reduce:transform-none";

export const HERO_BTN_SECONDARY =
  "h-12 rounded-xl border-[1.5px] border-[#0067B8]/30 bg-white/80 px-6 text-[15px] font-semibold text-[#0067B8] shadow-sm backdrop-blur transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#0067B8] hover:bg-white motion-reduce:transform-none";

/* ── Section backgrounds ──────────────────────────────────────────────────
 * Each section gets its own tinted ground (with soft colour glows) instead of
 * the same near-white grey, so the page has rhythm and warmth as you scroll.
 */
/** Warm blush for "the challenge": the pain points read warmer than the fixes. */
export const BG_WARM =
  "bg-[#FBF6F3] bg-[radial-gradient(ellipse_at_top_left,rgba(244,63,94,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(251,191,36,0.12),transparent_55%)]";

/** Rich Microsoft-blue wash for benefits. */
export const BG_BLUE =
  "bg-[#E4EEFA] bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(0,103,184,0.18),transparent_55%)]";

/** Crisp white-to-ice with a fine blue dot grid, for deliverables. */
export const BG_DOTS =
  "bg-[radial-gradient(rgba(0,103,184,0.12)_1px,transparent_1px),linear-gradient(180deg,#FFFFFF,#EBF3FC)] bg-[size:22px_22px,100%_100%]";

/** Mint-to-blue for the case study (outcomes are green). */
export const BG_MINT =
  "bg-[#EDF5F3] bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(0,103,184,0.12),transparent_55%)]";

/** Soft indigo for the FAQ. */
export const BG_INDIGO =
  "bg-[#ECEEFA] bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.12),transparent_55%)]";

/** Gradient text for the accent phrase in headings. */
export const ACCENT_TEXT =
  "bg-gradient-to-r from-[#0067B8] via-[#1A7FD0] to-sky-500 bg-clip-text text-transparent";
export const ACCENT_TEXT_DARK =
  "bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent";
