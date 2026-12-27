import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--color-bg-rgb) / <alpha-value>)",
        "bg-alt": "rgb(var(--color-bg-alt-rgb) / <alpha-value>)",
        "bg-surface": "rgb(var(--color-bg-surface-rgb) / <alpha-value>)",
        "bg-dark": "rgb(var(--color-bg-dark-rgb) / <alpha-value>)",
        primary: "rgb(var(--color-text-primary-rgb) / <alpha-value>)",
        secondary: "rgb(var(--color-text-secondary-rgb) / <alpha-value>)",
        muted: "rgb(var(--color-text-muted-rgb) / <alpha-value>)",
        border: "rgb(var(--color-border-rgb) / <alpha-value>)",
        "border-strong": "rgb(var(--color-border-strong-rgb) / <alpha-value>)",
        accent: "rgb(var(--color-accent-rgb) / <alpha-value>)",
        "accent-hover": "rgb(var(--color-accent-hover-rgb) / <alpha-value>)",
        "accent-soft": "rgb(var(--color-accent-soft-rgb) / <alpha-value>)",
        blue: "rgb(var(--color-accent-rgb) / <alpha-value>)",
        green: "rgb(var(--color-accent-green-rgb) / <alpha-value>)",
        "green-soft": "rgb(var(--color-accent-green-soft-rgb) / <alpha-value>)",
        red: "rgb(var(--color-accent-red-rgb) / <alpha-value>)",
        "red-soft": "rgb(var(--color-accent-red-soft-rgb) / <alpha-value>)",
        yellow: "rgb(var(--color-accent-yellow-rgb) / <alpha-value>)",
        "yellow-soft": "rgb(var(--color-accent-yellow-soft-rgb) / <alpha-value>)",
        purple: "rgb(var(--color-accent-purple-rgb) / <alpha-value>)",
        "purple-soft": "rgb(var(--color-accent-purple-soft-rgb) / <alpha-value>)"
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17, 17, 16, 0.04)",
        card: "0 1px 2px rgba(17, 17, 16, 0.03), 0 10px 30px -10px rgba(17, 17, 16, 0.08)",
        "card-hover": "0 4px 12px rgba(17, 17, 16, 0.06), 0 24px 48px -12px rgba(17, 17, 16, 0.14)"
      },
      borderRadius: {
        card: "20px"
      },
      maxWidth: {
        site: "1260px"
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        jakarta: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        inter: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"]
      }
    }
  },
  plugins: [typography]
};

export default config;
