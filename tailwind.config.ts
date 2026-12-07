import type { Config } from "tailwindcss";

/**
 * Design tokens for the "taslimul.com" brand.
 *
 * Change a colour here and it updates everywhere — components only ever use
 * these token names (e.g. `bg-volt`, `text-dim`), never raw hex values.
 */
const config: Config = {
  // Dark mode is switched by adding the `dark` class to <html> (see ThemeToggle).
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Theme-aware colours: the values are CSS variables (RGB) defined in app/globals.css
        // for light mode (:root) and dark mode (.dark), so one class works in both themes.
        // Named "paper", not "base": `text-base` is already Tailwind's 16px font-size class.
        paper: "rgb(var(--paper) / <alpha-value>)", // page background
        panel: "rgb(var(--panel) / <alpha-value>)", // cards and raised surfaces
        ink: "rgb(var(--ink) / <alpha-value>)", // primary text + inverse elements
        dim: "rgb(var(--dim) / <alpha-value>)", // secondary text
        rule: "rgb(var(--rule) / <alpha-value>)", // hairline borders

        // Fixed colours: identical in both themes.
        night: "#0B0D0E", // always-dark bands (status bar, ticker, services, footer)
        chalk: "#F2F3EF", // text on always-dark bands
        volt: "#2B4BFF", // primary brand accent (electric blue)
        lime: "#C6F432", // highlight accent (signal lime)
        term: "#0F1214", // terminal / video thumbnail background
        navy: "#1A3351", // intro video backdrop (matches the headshot's studio background)
      },
      fontFamily: {
        // CSS variables are injected by next/font in app/layout.tsx
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "1200px",
      },
      keyframes: {
        scan: { to: { top: "100%" } },
        blink: { "50%": { opacity: "0" } },
        ping: { "75%, 100%": { transform: "scale(2.2)", opacity: "0" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        shimmer: { to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        scan: "scan 6s linear infinite",
        blink: "blink 1s steps(1) infinite",
        ping: "ping 1.8s cubic-bezier(0,0,.2,1) infinite",
        marquee: "marquee 32s linear infinite",
        shimmer: "shimmer 2.2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
