/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#ff6a00", // YouvaBD Orange
        secondary: "#008296", // Blueish Green
        dark: "#111111",
      },
      container: {
        center: true,
        padding: "1rem",
      },
    },
  },
  plugins: [],
}