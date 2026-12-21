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
          deep: "#264653",
          forest: "#264653",
          teal: "#2A9D8F",
          green: "#2A9D8F",
          blue: "#74D3CE",
          soft: "#D1F4F2",
          pale: "#F5FFFE",
          mint: "#D1F4F2",
          cream: "#F5FFFE",
          ink: "#264653",
          gold: "#74D3CE"
        }
      }
    }
  },
  plugins: []
};

export default config;
