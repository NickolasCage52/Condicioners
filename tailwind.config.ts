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
        // Primary: терракота #E85D04 — тепло, Юг
        terracotta: {
          50: "#fef5f0",
          100: "#fde8dc",
          200: "#f9d5c4",
          300: "#f4b89a",
          400: "#ef9868",
          500: "#E85D04",
          600: "#d94a00",
          700: "#b43d00",
          800: "#8f3200",
          900: "#752a00",
          950: "#3f1500",
        },
        // Secondary: морской синий #0077B6
        secondary: {
          DEFAULT: "#0077B6",
          light: "#0096d6",
          dark: "#005a8c",
        },
        // Neutral light: #FFF8F0 тёплый белый/песочный
        sand: {
          50: "#FFF8F0",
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
        // Accent: янтарь #F5A623
        accent: {
          DEFAULT: "#F5A623",
          light: "#f7b94d",
          dark: "#d68a0f",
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
