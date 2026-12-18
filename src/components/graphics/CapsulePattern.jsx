/**
 * Rows of capsules, the shape the Groot wordmark is built from.
 * Each entry is [x, row, width].
 * @type {Array<[number, number, number]>}
 */
const CAPSULES = [
  [60, 0, 64],
  [136, 0, 28],
  [176, 0, 100],
  [0, 1, 28],
  [40, 1, 100],
  [152, 1, 28],
  [192, 1, 64],
  [96, 2, 64],
  [172, 2, 28],
  [212, 2, 64],
  [40, 3, 28],
  [80, 3, 100],
  [192, 3, 28],
  [136, 4, 64],
  [212, 4, 28],
];

/** Decorative only. Size, place and colour it with `className`. */
export function CapsulePattern({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 276 124"
      fill="currentColor"
      className={`pointer-events-none absolute ${className}`}
    >
      {CAPSULES.map(([x, row, width]) => (
        <rect
          key={`${x}-${row}`}
          x={x}
          y={row * 26}
          width={width}
          height="18"
          rx="9"
        />
      ))}
    </svg>
  );
}
