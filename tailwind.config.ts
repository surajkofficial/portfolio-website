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
        soft: "0 1px 2px rgba(20, 20, 19, 0.04)",
        card: "0 1px 3px rgba(20, 20, 19, 0.04), 0 8px 24px rgba(20, 20, 19, 0.04)",
        "card-hover": "0 4px 12px rgba(20, 20, 19, 0.06), 0 20px 40px rgba(20, 20, 19, 0.07)"
      },
      borderRadius: {
        card: "18px"
      },
      maxWidth: {
        site: "1200px"
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        jakarta: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        inter: ["var(--font-jakarta)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [typography]
};

export default config;
