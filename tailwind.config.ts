// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tetrisBlue: "#007ACC",
        tetrisYellow: "#FFD700",
        tetrisCyan: "#00FFFF",
        tetrisGreen: "#00FF00",
        tetrisRed: "#FF0000",
        tetrisPurple: "#800080",
        tetrisOrange: "#FFA500",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};

export default config;
