import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040D1A",
          900: "#0A192F",
          800: "#0E2547",
          700: "#13315C",
          600: "#1B4079",
        },
        electric: {
          700: "#1D4ED8",
          600: "#2563EB",
          500: "#3B82F6",
          400: "#60A5FA",
        },
        surface: {
          DEFAULT: "#F6F9FC",
          dark: "#071224",
        },
      },
      fontFamily: {
        sans: [
          "Inter Variable",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono Variable",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      boxShadow: {
        card: "0 1px 2px rgba(10, 25, 47, 0.04), 0 8px 24px rgba(10, 25, 47, 0.06)",
        "card-hover":
          "0 2px 4px rgba(10, 25, 47, 0.06), 0 16px 40px rgba(10, 25, 47, 0.12)",
        glow: "0 0 0 1px rgba(37, 99, 235, 0.14), 0 12px 48px rgba(37, 99, 235, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
