/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#faf7ef",
        foreground: "#1c1917",
        card: "#ffffff",
        primary: {
          DEFAULT: "#064e3b",
          dark: "#022c22",
          light: "#065f46",
        },
        forest: {
          DEFAULT: "#064e3b",
          dark: "#022c22",
          light: "#065f46",
        },
        sand: {
          DEFAULT: "#faf7ef",
          card: "#ffffff",
          border: "#e7dfcb",
          dark: "#f5f0e1",
        },
        accent: "#e7dfcb",
        success: "#059669",
        danger: "#dc2626",
        warning: "#92400e",
        muted: "#78716c",
      },
    },
  },
  plugins: [],
}