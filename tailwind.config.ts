import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        kizere: {
          deep: "#073B4C",
          forest: "#073B4C",
          teal: "#176B87",
          green: "#176B87",
          blue: "#247B91",
          soft: "#DCEEF2",
          pale: "#F1F7F8",
          mint: "#DCEEF2",
          cream: "#F5F7F8",
          ink: "#172B35",
          gold: "#F97360"
        }
      }
    }
  },
  plugins: []
};

export default config;
