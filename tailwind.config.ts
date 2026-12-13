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
        // Deep herbal green primary (#2F5D3A)
        forest: {
          50: "#F4F8F5",
          100: "#E4EFE6",
          200: "#C8DFCD",
          300: "#9EC7A8",
          400: "#6EA67C",
          500: "#4A8559",
          DEFAULT: "#2F5D3A",
          600: "#396E46",
          700: "#346540",
          800: "#2F5D3A",
          900: "#2F5D3A",
          950: "#1C3923",
        },
        // Botanical green secondary (harmonized with #2F5D3A)
        emerald: {
          50: "#F4F8F5",
          100: "#E4EFE6",
          200: "#C8DFCD",
          300: "#9EC7A8",
          400: "#6EA67C",
          DEFAULT: "#396E46",
          500: "#4A8559",
          600: "#2F5D3A",
          700: "#264C2F",
          800: "#1E3D26",
          900: "#17301E",
          950: "#0E1F13",
        },
        // Soft botanical sage/mint accent
        mint: {
          50: "#F5FAF6",
          100: "#E6F3E9",
          200: "#CCE6D2",
          300: "#A7D7B4",
          DEFAULT: "#A7D7B4",
          400: "#7EC291",
          500: "#54A76C",
          600: "#3E8753",
          700: "#2F6B41",
        },
        // Turmeric gold accent (#E0A526)
        turmeric: {
          50: "#FDF8E8",
          100: "#FAEECC",
          200: "#F5DB94",
          300: "#EFC55B",
          400: "#E8B338",
          DEFAULT: "#E0A526",
          500: "#E0A526",
          600: "#C48A18",
          700: "#9E6C13",
          800: "#7E5412",
          900: "#664411",
        },
        // Earthy brown accent (#6B4A2B)
        earth: {
          50: "#F9F5F1",
          100: "#EFE6DC",
          200: "#DFCCB8",
          300: "#C9AA8B",
          400: "#B0865F",
          500: "#8F6641",
          DEFAULT: "#6B4A2B",
          600: "#6B4A2B",
          700: "#593D23",
          800: "#48311C",
          900: "#392716",
        },
        // Warm cream background (#FAF6EC)
        ivory: {
          50: "#FFFFFF",
          DEFAULT: "#FAF6EC",
          100: "#FAF6EC",
          200: "#F3EBD8",
          300: "#E6DAC0",
          400: "#D2C19E",
        },
      },
      fontFamily: {
        sans: ["Inter", "'Noto Sans Telugu'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        heading: ["'Playfair Display'", "'Noto Sans Telugu'", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(47, 93, 58, 0.06), 0 2px 6px -1px rgba(107, 74, 43, 0.03)",
        "card-hover": "0 16px 32px -4px rgba(47, 93, 58, 0.12), 0 4px 12px -2px rgba(107, 74, 43, 0.05)",
        emerald: "0 8px 24px -4px rgba(47, 93, 58, 0.25)",
        turmeric: "0 8px 24px -4px rgba(224, 165, 38, 0.28)",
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
