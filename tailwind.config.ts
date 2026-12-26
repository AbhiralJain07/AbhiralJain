import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-newsreader)", "Newsreader", "Georgia", "serif"],
      },
      colors: {
        background: "#fbfaf7",
        foreground: "#121212",
        muted: "#787773",
        accent: "#141414",
        cardBg: "#fdfdfc",
        surfaceMuted: "#f3f1ec",
        borderDark: "#e6e4de",
        borderLight: "#ebe9e4",
      },
    },
  },
  plugins: [],
};
export default config;
