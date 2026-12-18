/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // text-primary uses a darker shade of the brand teal so it stays readable
      // on light surfaces; text-primary-bright keeps the original for dark areas.
      textColor: {
        primary: {
          DEFAULT: "hsl(var(--primary-text))",
          foreground: "hsl(var(--primary-foreground))",
          bright: "#34d399", // emerald-400: accent text on dark surfaces
        },
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        // Deep brand green, for fills and gradients. For text use text-primary.
        "primary-text": "hsl(var(--primary-text) / <alpha-value>)",
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Groot Brand Colors
        mint: {
          DEFAULT: "hsl(var(--mint))",
          light: "hsl(var(--mint-light))",
          foreground: "hsl(var(--mint-foreground))",
        },
        forest: {
          DEFAULT: "hsl(var(--forest))",
          foreground: "hsl(var(--forest-foreground))",
        },
        leaf: "hsl(var(--leaf))",
        charcoal: "hsl(var(--charcoal))",
        birch: "hsl(var(--birch))",
        teal: "hsl(var(--teal))",
        "brand-red": "hsl(var(--brand-red))",
        burgundy: {
          DEFAULT: "hsl(var(--burgundy))",
          dark: "hsl(var(--burgundy-dark))",
          light: "hsl(var(--burgundy-light))",
        },
        // Semantic neutrals (replaces raw slate)
        neutral: {
          50: "hsl(var(--neutral-50))",
          100: "hsl(var(--neutral-100))",
          200: "hsl(var(--neutral-200))",
          300: "hsl(var(--neutral-300))",
          400: "hsl(var(--neutral-400))",
          500: "hsl(var(--neutral-500))",
          600: "hsl(var(--neutral-600))",
          700: "hsl(var(--neutral-700))",
          800: "hsl(var(--neutral-800))",
          900: "hsl(var(--neutral-900))",
        },
        // Brand-tinted replacements for Tailwind's blue-grey slate/gray (used
        // ~970 times). Each shade keeps the ORIGINAL relative luminance, so
        // every contrast ratio is unchanged; only the hue moves to Groot's
        // neutrals: mint-tinted lights (hue 160, like --muted) and
        // charcoal-bark darks (hue 200, like --foreground). Delete these two
        // blocks to restore Tailwind's defaults.
        slate: {
          50: "#f8faf9",
          100: "#f0f6f4",
          200: "#deeae6",
          300: "#c7d6de",
          400: "#8ca6b3",
          500: "#5e7683",
          600: "#425762",
          700: "#2e434d",
          800: "#1b2b32",
          900: "#1d2d34", // = --foreground: one ink for headings & text site-wide
          950: "#050709",
        },
        gray: {
          50: "#f8fafa",
          100: "#f1f5f4",
          200: "#e2e8e6",
          300: "#cfd6d9",
          400: "#97a5ab",
          500: "#66747b",
          600: "#47565e",
          700: "#33434b",
          800: "#1c2a32",
          900: "#10191e",
          950: "#050809",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "draw-width-line": {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        "draw-height-line": {
          "0%": { height: "0%" },
          "100%": { height: "100%" },
        },
        "draw-height-5rem-line-bottom-to-top": {
          "0%": { height: "0rem" },
          "100%": { height: "5rem" },
        },
        "draw-height-5-04rem--line-bottom-to-top": {
          "0%": { height: "0rem" },
          "100%": { height: "5.04rem" },
        },
        "draw-height-line-cross-line": {
          "0%": { height: "0%" },
          "100%": { height: "20.2rem" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "draw-width-line": "draw-width-line 2s ease-out forwards",
        "draw-height-line": "draw-height-line 2s ease-out forwards",
        "draw-height-5rem-line-bottom-to-top":
          "draw-height-5rem-line-bottom-to-top 2s ease-out forwards",
        "draw-height-5-04rem--line-bottom-to-top":
          "draw-height-5-04rem--line-bottom-to-top 2s ease-out forwards",
        "draw-height-line-cross-line":
          "draw-height-line-cross-line 2s ease-out forwards",
      },
      screens: {
        lg: "960px",
        // Desktop width but short viewport (e.g. 1366x768 laptops). Defined
        // last so it overrides lg/xl/2xl spacing for "fit one screen" sections.
        "lg-short": { raw: "(min-width: 960px) and (max-height: 760px)" },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
