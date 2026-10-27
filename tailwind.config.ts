import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#F0FDF4",
          100: "#DCFCE7",
          200: "#BBF7D0",
          300: "#86EFAC",
          400: "#34D399",
          500: "#10B981",
          DEFAULT: "#064E3B",
          600: "#059669",
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
          950: "#022C22",
        },
        sage: {
          50: "#F0FDF4",
          100: "#E6F7EC",
          200: "#CCEED7",
          300: "#A3DEC0",
          400: "#6EE7B7",
          DEFAULT: "#10B981",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
          800: "#065F46",
          900: "#022C22",
        },
        ivory: {
          50: "#FFFFFF",
          DEFAULT: "#FFFFFF",
          100: "#F8FAF8",
          200: "#EEF4EF",
          300: "#E0EBE2",
          400: "#CBDCD0",
        },
        gold: {
          50: "#FBFDF8",
          100: "#ECFDF5",
          200: "#D1FAE5",
          300: "#6EE7B7",
          DEFAULT: "#10B981",
          400: "#34D399",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        heading: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(6, 78, 59, 0.05), 0 2px 6px -1px rgba(6, 78, 59, 0.03)",
        "card-hover": "0 20px 35px -5px rgba(6, 78, 59, 0.12), 0 8px 16px -4px rgba(6, 78, 59, 0.06)",
        emerald: "0 8px 25px -4px rgba(16, 185, 129, 0.35)",
        gold: "0 8px 25px -4px rgba(5, 150, 105, 0.25)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};

export default config;
