/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#08090d",
        accent: "var(--accent)",
        "accent-light": "var(--accent-light)",
        secondary: "#c3c3cb",
        tertiary: "var(--surface)",
        "black-100": "#111116",
        "black-200": "#0b0b0f",
        "white-100": "#f4f4f5",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #00000066",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
        "galaxy-pattern" : "url('/src/assets/bg.jpg')"
      },
    },
  },
  plugins: [],
};
