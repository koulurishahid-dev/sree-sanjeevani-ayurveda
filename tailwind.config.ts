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
        // Deep forest green primary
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
          900: "#064E3B", // Requested: #064E3B
          950: "#022C22",
        },
        // Emerald green secondary
        emerald: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          DEFAULT: "#059669",
          500: "#10B981",
          600: "#059669", // Requested: #059669
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
          950: "#022C22",
        },
        // Mint green accent
        mint: {
          50: "#F0FDF8",
          100: "#E0F9ED",
          200: "#C3F2DC",
          300: "#6EE7B7", // Requested: #6EE7B7
          DEFAULT: "#6EE7B7",
          400: "#4ADEA0",
          500: "#22C57E",
          600: "#16A363",
          700: "#15804F",
        },
        // Warm ivory background
        ivory: {
          50: "#FFFFFF",
          DEFAULT: "#FAF9F3", // Requested: #FAF9F3
          100: "#FAF9F3",
          200: "#F3F1E7",
          300: "#E7E4D3",
          400: "#D6D1BC",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        heading: ["var(--font-poppins)", "Poppins", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(6, 78, 59, 0.05), 0 2px 6px -1px rgba(6, 78, 59, 0.02)",
        "card-hover": "0 16px 32px -4px rgba(6, 78, 59, 0.10), 0 4px 12px -2px rgba(6, 78, 59, 0.04)",
        emerald: "0 8px 24px -4px rgba(5, 150, 105, 0.28)",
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
