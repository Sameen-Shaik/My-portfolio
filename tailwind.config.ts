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
        bg: "#050816",
        cyan: "#79e6ff",
        blue: "#5d7cff",
        violet: "#8575ff",
        orange: "#ff9b5e",
        pink: "#ff6fb4",
      },
      fontFamily: {
        sans: [
          "\"Avenir Next\"",
          "Avenir",
          "\"Segoe UI\"",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        display: [
          "\"Satoshi\"",
          "\"Avenir Next\"",
          "Avenir",
          "\"Segoe UI\"",
          "sans-serif",
        ],
      },
      animation: {
        drift: "drift 10s ease-in-out infinite",
        "drift-slow": "drift 18s ease-in-out infinite",
        "spin-slow": "spin 26s linear infinite",
        "spin-reverse": "spinReverse 20s linear infinite",
        pulsebeam: "pulsebeam 4s ease-in-out infinite",
        "float-deep": "floatDeep 8s ease-in-out infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -18px, 0)" },
        },
        spinReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        pulsebeam: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.05)" },
        },
        floatDeep: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotateX(0deg)" },
          "50%": { transform: "translate3d(0, -12px, 0) rotateX(8deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
