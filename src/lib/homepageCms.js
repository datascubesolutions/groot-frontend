// @ts-nocheck
// Stable keys tying CMS-edited Home page items to their fixed visuals
// (icon, link, subtitle, activities). Saved with each item by the admin so
// reordering moves the whole card, not just its text.
export const HOME_SERVICE_KEYS = [
  "fabric",
  "power-bi",
  "ai-foundry",
  "copilot",
];
export const HOME_STEP_KEYS = ["discover", "build", "enable", "protect"];

/**
 * Merge CMS items onto default items, following the CMS order.
 * Items are matched by `key`; legacy items without a key fall back to their
 * position. The result always contains every default exactly once — defaults
 * the CMS doesn't mention are appended — so fixed layouts keep their shape.
 *
 * @template T
 * @param {Array<T & { key: string }>} defaults
 * @param {unknown} items
 * @param {(base: T & { key: string }, item: Record<string, any>) => T & { key: string }} merge
 */
export function mergeCmsItems(defaults, items, merge) {
  if (!Array.isArray(items) || items.length === 0) return defaults;

  const byKey = new Map(defaults.map((d) => [d.key, d]));
  const seen = new Set();
  const result = [];

  items.forEach((item, index) => {
    if (!item || typeof item !== "object") return;
    const base = (item.key && byKey.get(item.key)) || defaults[index];
    if (!base || seen.has(base.key)) return;
    seen.add(base.key);
    result.push(merge(base, item));
  });

  defaults.forEach((d) => {
    if (!seen.has(d.key)) result.push(d);
  });

  return result;
}
