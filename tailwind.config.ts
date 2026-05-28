import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Locked palette — Deep Navy & Cream
        cream: "#FAF6EE",
        sand: "#E8DFCF",
        navy: "#1F3252",
        ink: "#0E1C33",
        brand: {
          DEFAULT: "#1F3252",
          fg: "#0E1C33",
        },
        // Semantic tokens (mirror CSS variables in globals.css)
        bg: "var(--bg-primary)",
        surface: "var(--surface)",
        accent: "var(--accent)",
        contrast: "var(--contrast)",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      maxWidth: {
        content: "1200px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
