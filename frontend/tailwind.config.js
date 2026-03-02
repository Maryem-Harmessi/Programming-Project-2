/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        earth: "#513229",
        cream: "#F4F1E2",
        sky: "#D8EBF9",
        bay: "#FCE6B7",
        sage: "#D7D4B1",
        muted: "#8C7B6B",
      },
      boxShadow: {
        soft: "0 12px 30px rgba(81,50,41,0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};