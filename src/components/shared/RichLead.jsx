// @ts-nocheck
// src/components/shared/RichLead.jsx

/** Longest phrase we bold; anything longer reads as a heavy block, not a takeaway. */
const MAX = 90;

/**
 * Lead paragraph with one key phrase in bold, so the takeaway stands out
 * (same pattern as the service pages: "... — with evidence, not assumptions.").
 *
 * - Several sentences → bold the last one (or the first, with
 *   `emphasis="first"`, for copy that opens with a hook), falling back to the
 *   other end if the preferred sentence is too long.
 * - Otherwise → bold the part after the last em dash.
 * - Nothing short enough → plain text.
 */
export function RichLead({
  children,
  emphasis = "last",
  strongClass = "font-bold text-[#1b2b36]",
}) {
  if (typeof children !== "string") return children;
  const text = children.trim();
  const strong = (s) => <strong className={strongClass}>{s}</strong>;

  const sentences = text.match(/[^.!?]+[.!?]+["”’]?(\s+|$)/g);
  if (sentences && sentences.length > 1) {
    const first = sentences[0];
    const last = sentences[sentences.length - 1];
    const order = emphasis === "first" ? ["first", "last"] : ["last", "first"];
    for (const which of order) {
      if (which === "first" && first.trim().length <= MAX) {
        return (
          <>
            {strong(first.trim())} {text.slice(first.length)}
          </>
        );
      }
      if (which === "last" && last.trim().length <= MAX) {
        return (
          <>
            {text.slice(0, text.length - last.trimEnd().length)}
            {strong(last.trim())}
          </>
        );
      }
    }
  }

  const dash = text.lastIndexOf(" — ");
  if (dash > 0 && text.length - dash - 3 <= MAX) {
    return (
      <>
        {text.slice(0, dash + 3)}
        {strong(text.slice(dash + 3))}
      </>
    );
  }
  return text;
}
