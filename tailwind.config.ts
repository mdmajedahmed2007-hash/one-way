import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0E0E0E", soft: "#1A1A1A", muted: "#55524D" },
        ivory: { DEFAULT: "#FAF7F2", deep: "#F1EADF", card: "#FFFFFF" },
        flame: { 300: "#FDBA74", 400: "#FB923C", 500: "#F97316", 600: "#EA580C", 700: "#C2410C" },
        gold: "#F59E0B",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-bangla)", "Georgia", "serif"],
        sans: ["var(--font-bangla)", "var(--font-sans)", "system-ui", "sans-serif"],
        bangla: ["var(--font-bangla)", "var(--font-sans)", "sans-serif"],
      },
      animation: { marquee: "marquee 28s linear infinite" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
    },
  },
  plugins: [],
};
export default config;
