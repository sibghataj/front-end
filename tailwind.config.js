/**
 * Tailwind — Nexora design tokens
 * Mirrors index.css: Inter typography, spacing xs–2xl, primary #ff9900
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        primary: "#ff9900",
        "primary-hover": "#e68a00",
        secondary: "#1a1a1a",
        background: "#f2f2f2",
        surface: "#ffffff",
        border: "#e5e7eb",
        textPrimary: "#111827",
        textSecondary: "#6b7280",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
      },
      fontSize: {
        "heading-xl": ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-lg": ["28px", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-md": ["24px", { lineHeight: "1.2", fontWeight: "700" }],
        body: ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        small: ["14px", { lineHeight: "1.4", fontWeight: "400" }],
        btn: ["16px", { lineHeight: "1", fontWeight: "600" }],
        "product-title": ["18px", { lineHeight: "1.3", fontWeight: "600" }],
        price: ["20px", { lineHeight: "1", fontWeight: "700" }],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.08)",
        "card-hover": "0 4px 12px 0 rgb(0 0 0 / 0.12)",
      },
      transitionDuration: {
        card: "200ms",
      },
      maxWidth: {
        "product-card": "280px",
        sidebar: "240px",
      },
    },
  },
  plugins: [],
};
