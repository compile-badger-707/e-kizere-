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
          forest: "#123c35",
          green: "#1d6656",
          mint: "#e8f3ed",
          cream: "#fbfaf6",
          gold: "#e9b96b"
        }
      }
    }
  },
  plugins: []
};

export default config;
