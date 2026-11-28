import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: {
            DEFAULT: "rgb(var(--cs-brand-primary-rgb) / <alpha-value>)",
            dark: "rgb(var(--cs-brand-primary-dark-rgb) / <alpha-value>)",
          },
          secondary: "rgb(var(--cs-brand-secondary-rgb) / <alpha-value>)",
          accent: "rgb(var(--cs-brand-accent-rgb) / <alpha-value>)",
          gold: {
            DEFAULT: "rgb(var(--cs-brand-gold-rgb) / <alpha-value>)",
            dark: "rgb(var(--cs-brand-gold-dark-rgb) / <alpha-value>)",
          },
          navy: "rgb(var(--cs-brand-navy-rgb) / <alpha-value>)",
        },
        ink: "rgb(var(--cs-ink-rgb) / <alpha-value>)",
        muted: "rgb(var(--cs-muted-rgb) / <alpha-value>)",
        surface: "rgb(var(--cs-surface-rgb) / <alpha-value>)",
        raised: "var(--cs-surface-raised)",
        line: "rgb(var(--cs-border-rgb) / <alpha-value>)",
        success: "var(--cs-success)",
        warning: "var(--cs-warning)",
        danger: "var(--cs-danger)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 29, 41, 0.04), 0 10px 28px -18px rgba(15, 29, 41, 0.22)",
        "card-hover": "0 4px 12px rgba(15, 29, 41, 0.06), 0 20px 38px -20px rgba(36, 85, 112, 0.26)",
        glow: "0 12px 32px -12px rgba(43, 111, 156, 0.55)",
        gold: "0 14px 30px -12px rgba(246, 173, 47, 0.6)",
        float: "0 24px 50px -24px rgba(4, 20, 32, 0.7)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 320ms ease-out both",
        "float-slow": "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
