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
          50: "#F2F6F4",
          100: "#E1ECE6",
          200: "#C3D9CD",
          300: "#9FBEAE",
          400: "#638F77",
          500: "#2B5A49",
          DEFAULT: "#173D30",
          600: "#173D30",
          700: "#123126",
          800: "#0E241D",
          900: "#091712",
        },
        sage: {
          50: "#F7F9F6",
          100: "#EDF2EB",
          200: "#DBE4D7",
          300: "#B8CBB4",
          400: "#A3BA9C",
          DEFAULT: "#91A98B",
          500: "#91A98B",
          600: "#758F6F",
          700: "#586D53",
          800: "#3D4C3A",
          900: "#263024",
        },
        ivory: {
          50: "#FAF9F5",
          DEFAULT: "#F8F5EC",
          100: "#F8F5EC",
          200: "#EFEADB",
          300: "#E2D9C3",
          400: "#D4C7AB",
        },
        gold: {
          50: "#FAF6ED",
          100: "#F3E9D3",
          200: "#E8D5AA",
          300: "#DCBE81",
          DEFAULT: "#D9B976",
          400: "#D9B976",
          500: "#C6A052",
          600: "#A68239",
          700: "#7E6128",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        heading: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(23, 61, 48, 0.06), 0 2px 6px -1px rgba(23, 61, 48, 0.04)",
        "card-hover": "0 12px 30px -4px rgba(23, 61, 48, 0.12), 0 4px 10px -2px rgba(23, 61, 48, 0.06)",
        gold: "0 4px 20px -2px rgba(217, 185, 118, 0.25)",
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
