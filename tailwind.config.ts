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
        cream: "#fcf8f3",
        oxblood: "#720808",
        crimson: "#a10728",
        pink: {
          soft: "#fec6d3",
          light: "#fff1f3",
          blush: "#f6e6e5",
          DEFAULT: "#fec6d3",
        },
        powder: "#bad4ed",
        paleblue: "#dae9f7",
        linen: "#efe4d8",
      },
      fontFamily: {
        serif: ["var(--font-kalnia)", "Kalnia", "serif"],
        sans: ["var(--font-onest)", "Onest", "sans-serif"],
        script: ["var(--font-playwrite)", "Playwrite US Trad", "cursive"],
      },
      borderRadius: {
        "arch": "140px 140px 0 0",
        "arch-lg": "240px 240px 0 0",
      },
    },
  },
  plugins: [],
};

export default config;
