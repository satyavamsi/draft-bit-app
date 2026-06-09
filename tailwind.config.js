/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0d1b3e",
          surface: "#1e2f5c",
          "surface-light": "#253a6e",
          primary: "#7c3aed",
          "primary-light": "#a855f7",
          muted: "#a8b4cc",
          header: "#1a3a8a",
        },
      },
    },
  },
  plugins: [],
};
