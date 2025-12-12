import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1959AC",
          dark: "#0546D2",
        },
        text: {
          DEFAULT: "#222222",
        },
      },
      fontFamily: {
        heading: ["Roboto Condensed", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      fontSize: {
        heading: "42px",
        subheading: ["20px", "24px"],
      },
      letterSpacing: {
        tight: "-0.02em", // -2%
      },
    },
  },
  plugins: [],
};
export default config;

