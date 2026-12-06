import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Syvorix brand palette, derived from the logo mark:
      //   charcoal #151412 (the "Y"), orange #F9672E (the sun), warm cream page.
      // Surface colours are CSS variables (see globals.css) so any section can
      // flip to the dark charcoal surface with data-surface="dark" and every
      // existing utility (bg-bg-secondary, text-muted, border-border...) follows.
      colors: {
        ink: "#151412", // brand charcoal (constant)
        page: "rgb(var(--page) / <alpha-value>)",
        sunken: "rgb(var(--sunken) / <alpha-value>)",
        "bg-secondary": "rgb(var(--surface) / <alpha-value>)",
        text: {
          primary: "rgb(var(--text-primary) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "#F9672E", // logo orange
          hover: "#FF7B45",
          ink: "rgb(var(--accent-text) / <alpha-value>)", // orange that is legible as text
        },
        border: {
          DEFAULT: "rgb(var(--border-c) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        xs: ["14px", "1.5"],
        sm: ["16px", "1.6"],
        base: ["18px", "1.6"],
        lg: ["24px", "1.4"],
        xl: ["32px", "1.3"],
        "2xl": ["40px", "1.2"],
        "3xl": ["56px", "1.15"],
      },
      spacing: {
        18: "4.5rem",
        24: "6rem",
        32: "8rem",
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px",
        pill: "999px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(21,20,18,0.08)",
        md: "0 6px 18px rgba(21,20,18,0.10)",
        lg: "0 16px 40px rgba(21,20,18,0.14)",
        "accent-glow": "0 0 24px rgba(249,103,46,0.30)",
      },
      transitionTimingFunction: {
        "brand-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
