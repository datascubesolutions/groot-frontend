// src/components/sections/microsoft/RichTitle.jsx
import { ACCENT_TEXT, ACCENT_TEXT_DARK } from "./styles";

/**
 * Renders a heading with its key phrase in accent gradient text.
 * "Same Question. Too Many Answers." → accent on "Too Many Answers."
 * Otherwise the last two words get the accent ("Ten Weeks to Governed Data").
 */
/** @param {{ children: import("react").ReactNode, dark?: boolean }} props */
export function RichTitle({ children, dark = false }) {
  const text = typeof children === "string" ? children : null;
  if (!text) return children;

  let head;
  let tail;
  const dot = text.indexOf(". ");
  if (dot > 0 && dot < text.length - 2) {
    head = text.slice(0, dot + 2);
    tail = text.slice(dot + 2);
  } else {
    const words = text.split(" ");
    if (words.length < 3) return text;
    head = words.slice(0, -2).join(" ") + " ";
    tail = words.slice(-2).join(" ");
  }

  return (
    <>
      {head}
      <span className={dark ? ACCENT_TEXT_DARK : ACCENT_TEXT}>{tail}</span>
    </>
  );
}
