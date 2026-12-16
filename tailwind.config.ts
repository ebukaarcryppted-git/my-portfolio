import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-viga)", "sans-serif"],
        heading: ["var(--font-russo-one)", "sans-serif"],
        display: ["var(--font-bungee)", "sans-serif"],
      },
      colors: {
        palette: {
          navy: "#0A1931",
          prussian: "#1A3D63",
          steel: "#4A7FA7",
          ice: "#B3CFE5",
          arctic: "#F6FAFD",
        },
      },
      borderRadius: {
        bento: "24px",
        "bento-lg": "28px",
      },
    },
  },
  plugins: [],
};

export default config;
