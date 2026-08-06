import type { Config } from "tailwindcss";

/**
 * Every colour here resolves to a CSS custom property declared in
 * app/globals.css. Components reference semantic names (surface-2, text-3,
 * brand) rather than raw palette values, so the palette can change in one
 * place and Tailwind can still statically extract each class.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",

        surface: {
          1: "rgb(var(--surface-1))",
          2: "rgb(var(--surface-2))",
          3: "rgb(var(--surface-3))",
        },

        line: {
          1: "rgb(var(--line-1))",
          2: "rgb(var(--line-2))",
        },

        text: {
          1: "rgb(var(--text-1))",
          2: "rgb(var(--text-2))",
          3: "rgb(var(--text-3))",
          4: "rgb(var(--text-4))",
        },

        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          2: "rgb(var(--brand-2) / <alpha-value>)",
          3: "rgb(var(--brand-3) / <alpha-value>)",
        },

      },

      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },

      letterSpacing: {
        /* Display sizes need negative tracking to stay optically even. */
        display: "-0.028em",
        label: "0.14em",
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      transitionTimingFunction: {
        out: "var(--ease-out)",
      },

      transitionDuration: {
        fast: "var(--dur-fast)",
        base: "var(--dur-base)",
        slow: "var(--dur-slow)",
      },

      backgroundImage: {
        "brand-gradient":
          "linear-gradient(to right, rgb(var(--brand)), rgb(var(--brand-2)))",
        "brand-text":
          "linear-gradient(to right, rgb(167 139 250), rgb(129 140 248), rgb(103 232 249))",
      },

      boxShadow: {
        brand: "0 8px 24px -8px rgb(var(--brand) / 0.45)",
        lift: "0 0 35px rgb(var(--brand) / 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
