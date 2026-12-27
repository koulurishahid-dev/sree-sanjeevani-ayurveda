import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        site: "1200px",
      },
      colors: {
        // Leaf green #2F5D3A & deep green #173524
        forest: {
          50: "#EEF3EA",
          100: "#E0E9DA",
          200: "#C5D7BC",
          300: "#9EBFA0",
          400: "#6EA077",
          500: "#477A52",
          DEFAULT: "#2F5D3A",
          600: "#2F5D3A",
          700: "#285032",
          800: "#204229",
          900: "#2F5D3A",
          950: "#173524",
        },
        // Harmonized botanical green secondary
        emerald: {
          50: "#EEF3EA",
          100: "#E0E9DA",
          200: "#C5D7BC",
          300: "#9EBFA0",
          400: "#6EA077",
          DEFAULT: "#2F5D3A",
          500: "#3B6E47",
          600: "#2F5D3A",
          700: "#254B2E",
          800: "#1D3E28",
          900: "#173524",
          950: "#11261A",
        },
        // Herbal mist #EEF3EA
        mist: {
          DEFAULT: "#EEF3EA",
          50: "#FFFFFF",
          100: "#EEF3EA",
          200: "#E0E9DA",
          300: "#CBD8C3",
        },
        // Brass #8C6A2F
        brass: {
          DEFAULT: "#8C6A2F",
          light: "#B38E49",
          dark: "#6E5223",
        },
        // Soft sage/mint accent
        mint: {
          50: "#F4F8F2",
          100: "#EEF3EA",
          200: "#D2E2C9",
          300: "#B8DFC2",
          DEFAULT: "#B8DFC2",
          400: "#7EC291",
          500: "#54A76C",
          600: "#3E8753",
          700: "#2F6B41",
        },
        // Sesame oil gold #C8921E
        turmeric: {
          50: "#FBF5E6",
          100: "#F5E7C2",
          200: "#EBD08A",
          300: "#DFB854",
          400: "#D4A32E",
          DEFAULT: "#C8921E",
          500: "#C8921E",
          600: "#AE7D16",
          700: "#8C6A2F",
          800: "#6E5223",
          900: "#543E19",
        },
        // Secondary accent: Brass / Terracotta harmony
        terracotta: {
          50: "#FAF4EE",
          100: "#F3E5D6",
          200: "#E4C7A9",
          300: "#CFA377",
          400: "#B6804B",
          DEFAULT: "#8C6A2F",
          500: "#8C6A2F",
          600: "#755725",
          700: "#5E451D",
        },
        // Herbal mist #EEF3EA & pure white #FFFFFF surfaces
        ivory: {
          50: "#FFFFFF",
          DEFAULT: "#FFFFFF",
          100: "#F6F9F3",
          200: "#EEF3EA",
          300: "#D6E0D0",
          400: "#BAC9B2",
        },
        // Accessible neutral ink text
        ink: {
          heading: "#173524",
          body: "#3A4B3E",
        },
      },
      fontFamily: {
        sans: ["'Noto Sans'", "'Noto Sans Telugu'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        heading: ["'Noto Serif'", "'Noto Serif Telugu'", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 8px 30px rgba(47, 93, 58, 0.08)",
        "card-hover": "0 16px 36px rgba(47, 93, 58, 0.13)",
        emerald: "0 8px 24px -4px rgba(47, 93, 58, 0.24)",
        turmeric: "0 8px 24px -4px rgba(217, 164, 65, 0.28)",
      },
      borderRadius: {
        card: "16px",
        "2xl": "1rem",
        "3xl": "1.25rem",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
