import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090909",
        gold: "#d4af37",
        "gold-light": "#ead58d",
        paper: "#f7f6f2"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        display: ["Georgia", "serif"]
      },
      boxShadow: {
        luxe: "0 24px 70px rgba(0, 0, 0, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
