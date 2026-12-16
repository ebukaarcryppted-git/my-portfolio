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
        apple: {
          blue: "#0071E3",
          blueHover: "#0077ED",
          blueDark: "#2997FF",
          surface: "#F5F5F7",
          surfaceDark: "#141416",
          ink: "#1D1D1F",
          secondary: "#6E6E73",
          tertiary: "#86868B",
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
