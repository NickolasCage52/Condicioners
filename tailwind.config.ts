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
        terracotta: {
          50: "#fdf6f4",
          100: "#fce9e5",
          200: "#f9d5ce",
          300: "#f4b5a8",
          400: "#eb8b77",
          500: "#e06b52",
          600: "#cc5138",
          700: "#ab402b",
          800: "#8d3827",
          900: "#753325",
          950: "#40170f",
        },
        sand: {
          50: "#faf8f5",
          100: "#f4efe8",
          200: "#e7dcd0",
          300: "#d4c2ae",
          400: "#bda488",
          500: "#ac8d6e",
          600: "#9f7a5e",
          700: "#83634e",
          800: "#6d5243",
          900: "#5a4539",
          950: "#2f231c",
        },
        accent: {
          DEFAULT: "#0d9488",
          light: "#14b8a6",
          dark: "#0f766e",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
