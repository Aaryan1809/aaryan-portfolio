import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#080808",
          secondary: "#0F0F0F",
          tertiary: "#141414",
          elevated: "#1A1A1A"
        },
        border: {
          DEFAULT: "#242424",
          subtle: "#1C1C1C",
        },
        primary: "#F0EDE8",
        secondary: "#8A8480",
        tertiary: "#504C48",
        accent: {
          DEFAULT: "#C8A96E",
          light: "#D4B87A",
          glow: "rgba(200,169,110,0.12)",
          subtle: "rgba(200,169,110,0.06)",
        },
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      spacing: {
        "section-desktop": "140px",
        "section-mobile": "72px",
      },
    },
  },
  plugins: [],
};
export default config;
