/** Systems being found and mapped. */
function DiscoverVisual() {
  return (
    <>
      <g className="fill-none stroke-primary" strokeWidth="2">
        <path d="M84 36 C120 36 118 80 152 80" />
        <path d="M84 80 H152" />
        <path d="M84 124 C120 124 118 80 152 80" />
      </g>
      {["ERP", "CRM", "Files"].map((label, i) => (
        <g key={label}>
          <rect
            x="20"
            y={20 + i * 44}
            width="64"
            height="32"
            rx="10"
            className="fill-mint-light"
          />
          <text
            x="52"
            y={41 + i * 44}
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            className="fill-forest"
          >
            {label}
          </text>
        </g>
      ))}
      <path
        d="M204 106 L222 124"
        strokeWidth="9"
        strokeLinecap="round"
        className="stroke-forest"
      />
      <circle
        cx="184"
        cy="80"
        r="32"
        strokeWidth="6"
        className="fill-white stroke-forest"
      />
      <path
        d="M171 81 l9 9 l17 -19"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-primary-text"
      />
    </>
  );
}

/** Azure, Fabric and Purview standing on one governed base. */
function BuildVisual() {
  const tiles = [
    { logo: "/svg/azure-2.svg", x: 18, y: 46, size: 54, icon: 30 },
    {
      logo: "/svg/microsoft-purview-seeklogo.svg",
      x: 168,
      y: 46,
      size: 54,
      icon: 32,
    },
    { logo: "/svg/fabric_48_color.svg", x: 80, y: 20, size: 80, icon: 48 },
  ];
  return (
    <>
      {tiles.map(({ logo, x, y, size, icon }) => (
        <g key={logo}>
          <rect
            x={x}
            y={y}
            width={size}
            height={size}
            rx={size * 0.26}
            strokeWidth="1.5"
            className="fill-white stroke-forest/15"
          />
          <image
            href={logo}
            x={x + (size - icon) / 2}
            y={y + (size - icon) / 2}
            width={icon}
            height={icon}
          />
        </g>
      ))}

      {/* Base: a lighter step under the main slab gives it weight */}
      <rect
        x="22"
        y="116"
        width="196"
        height="34"
        rx="13"
        className="fill-primary/50"
      />
      <rect
        x="8"
        y="106"
        width="224"
        height="36"
        rx="13"
        className="fill-forest"
      />
      <path
        d="M77 123 V119 a5.5 5.5 0 0 1 11 0 V123"
        strokeWidth="2.5"
        className="fill-none stroke-primary"
      />
      <rect
        x="74"
        y="122"
        width="17"
        height="12"
        rx="3.5"
        className="fill-primary"
      />
      <text
        x="99"
        y="129.5"
        fontSize="15"
        fontWeight="600"
        className="fill-white"
      >
        Governed
      </text>
    </>
  );
}

/** A report page. Carries no figures, so none can be read as results. */
function EnableVisual() {
  return (
    <>
      {[46, 78, 110].map((y) => (
        <path
          key={y}
          d={`M24 ${y} H216`}
          strokeWidth="1.5"
          className="stroke-forest/10"
        />
      ))}
      {[34, 46, 40, 62, 76, 92].map((height, i) => (
        <rect
          key={height}
          x={28 + i * 32}
          y={138 - height}
          width="20"
          height={height}
          rx="6"
          className={i === 5 ? "fill-forest" : "fill-primary/40"}
        />
      ))}
      <path
        d="M38 88 L70 74 L102 80 L134 56 L166 42 L198 26"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-primary-text"
      />
      <circle
        cx="198"
        cy="26"
        r="6"
        strokeWidth="3.5"
        className="fill-white stroke-primary-text"
      />
    </>
  );
}

/** A steady signal, watched over. */
function ProtectVisual() {
  return (
    <>
      <path
        d="M16 82 H50 L62 54 L78 108 L90 82 H104"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-primary"
      />
      <path
        d="M168 24 L218 42 V80 C218 110 196 128 168 138 C140 128 118 110 118 80 V42 Z"
        className="fill-forest"
      />
      <path
        d="M147 82 l15 15 l28 -32"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-white"
      />
    </>
  );
}

/**
 * Keys match HOME_STEP_KEYS in lib/homepageCms.js.
 * @type {Record<string, () => import("react").ReactElement>}
 */
const VISUALS = {
  discover: DiscoverVisual,
  build: BuildVisual,
  enable: EnableVisual,
  protect: ProtectVisual,
};

/**
 * Small decorative illustration for a "How we work" step, by step key.
 * @param {{ stepKey: string, className?: string }} props
 */
export function ProcessStepVisual({ stepKey, className = "" }) {
  const Visual = VISUALS[stepKey];
  if (!Visual) return null;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 240 160"
      className={className}
    >
      <Visual />
    </svg>
  );
}
