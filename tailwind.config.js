/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        umps: {
          orange: "#FF7A1A",
          red: "#E02424",
          yellow: "#FFD600",
          dark: "#0B1120",
          light: "#F9FAFB",
        },
      },
    },
  },
  plugins: [],
};
