// src/components/sections/microsoft/leadContext.js
// Carries what a visitor told us on a Microsoft page (the problems they marked
// "That's us", their cost estimate) into the contact forms, so the first sales
// conversation starts from their own words. Session-only, best effort: storage
// can be blocked (private mode), so every access is wrapped.

const KEY = "groot_ms_lead_context";

export function readLeadContext() {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** @param {Record<string, any>} patch */
export function updateLeadContext(patch) {
  try {
    const next = { ...readLeadContext(), ...patch };
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: the forms simply start empty */
  }
}

/** @param {number} n */
const money = (n) =>
  "$" + Math.round(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

/** A short, human summary to seed a contact form's message. */
export function leadContextSummary(ctx = readLeadContext()) {
  const lines = [];
  if (ctx.pains?.length) {
    lines.push(`Challenges that sound like us: ${ctx.pains.join(", ")}.`);
  }
  if (ctx.estimate?.yearlyCost) {
    lines.push(
      `Our rough estimate: ~${Math.round(ctx.estimate.yearlyHours).toLocaleString("en-US")} hours / ${money(ctx.estimate.yearlyCost)} a year (${ctx.estimate.people} people × ${ctx.estimate.hours} h/week).`
    );
  }
  return lines.join("\n");
}

export { money };
