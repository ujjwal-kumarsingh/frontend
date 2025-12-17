/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 900: "#0b0f19", 700: "#121726", 500: "#1c2338", 300: "#2a3555" },
        accent: { 500: "#60a5fa", 400: "#93c5fd" },
      },
    },
  },
  plugins: [],
}
