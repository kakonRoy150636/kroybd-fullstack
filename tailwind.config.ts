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
        sans: ["var(--font-hind-siliguri)", "var(--font-jakarta)", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-hind-siliguri)", "sans-serif"],
      },
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        accent: "var(--accent)",
        accent2: "var(--accent-2)",
        gold: "#D4A853",
      },
    },
  },
  plugins: [],
};

export default config;
