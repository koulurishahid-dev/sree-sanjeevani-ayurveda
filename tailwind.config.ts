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
        // Deep herbal green primary (#2F5D3A) & darker (#1F4029)
        forest: {
          50: "#F4F8F5",
          100: "#E4EFE6",
          200: "#C8DFCD",
          300: "#9EC7A8",
          400: "#6EA67C",
          500: "#4A8559",
          DEFAULT: "#2F5D3A",
          600: "#356841",
          700: "#2F5D3A",
          800: "#274E31",
          900: "#2F5D3A",
          950: "#1F4029",
        },
        // Harmonized botanical green secondary
        emerald: {
          50: "#F4F8F5",
          100: "#E4EFE6",
          200: "#C8DFCD",
          300: "#9EC7A8",
          400: "#6EA67C",
          DEFAULT: "#2F5D3A",
          500: "#3C7449",
          600: "#2F5D3A",
          700: "#254B2E",
          800: "#1F4029",
          900: "#193321",
          950: "#112417",
        },
        // Soft sage/mint accent
        mint: {
          50: "#F5FAF6",
          100: "#E6F3E9",
          200: "#CCE6D2",
          300: "#B8DFC2",
          DEFAULT: "#B8DFC2",
          400: "#7EC291",
          500: "#54A76C",
          600: "#3E8753",
          700: "#2F6B41",
        },
        // Turmeric gold accent (#D9A441)
        turmeric: {
          50: "#FCF7EA",
          100: "#F7ECCB",
          200: "#EFD896",
          300: "#E5C05F",
          400: "#DFB14D",
          DEFAULT: "#D9A441",
          500: "#D9A441",
          600: "#BD8829",
          700: "#96691E",
          800: "#785319",
          900: "#5E4114",
        },
        // Secondary accent: Terracotta (#B5603A)
        terracotta: {
          50: "#FBF3EF",
          100: "#F6E3DA",
          200: "#ECC4B2",
          300: "#DF9E82",
          400: "#CD7A57",
          DEFAULT: "#B5603A",
          500: "#B5603A",
          600: "#9C4E2C",
          700: "#7E3E23",
        },
        // Warm cream background (#FBF7EE) & alternate sections (#F3EBDB)
        ivory: {
          50: "#FFFFFF",
          DEFAULT: "#FBF7EE",
          100: "#FBF7EE",
          200: "#F3EBDB",
          300: "#E6DAC2",
          400: "#D1C09E",
        },
        // Accessible neutral ink text (never pure black)
        ink: {
          heading: "#23301F",
          body: "#4A5545",
        },
      },
      fontFamily: {
        sans: ["'Inter'", "'Noto Sans Telugu'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        heading: ["'Cormorant Garamond'", "'Noto Serif Telugu'", "Georgia", "serif"],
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
