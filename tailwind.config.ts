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
        bg: "var(--color-bg)",
        "bg-alt": "var(--color-bg-alt)",
        "bg-dark": "var(--color-bg-dark)",
        primary: "var(--color-text-primary)",
        secondary: "var(--color-text-secondary)",
        muted: "var(--color-text-muted)",
        border: "var(--color-border)",
        blue: "var(--color-accent-blue)",
        green: "var(--color-accent-green)",
        red: "var(--color-accent-red)",
        yellow: "var(--color-accent-yellow)",
        purple: "var(--color-accent-purple)"
      },
      boxShadow: {
        card: "0 1px 6px rgba(60,64,67,0.12), 0 4px 16px rgba(60,64,67,0.08)",
        "card-hover": "0 4px 12px rgba(60,64,67,0.16), 0 16px 32px rgba(60,64,67,0.12)"
      },
      borderRadius: {
        card: "16px"
      },
      maxWidth: {
        site: "1280px"
      },
      fontFamily: {
        jakarta: ["var(--font-jakarta)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"]
      }
    }
  },
  plugins: [typography]
};

export default config;
