/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f5f4ef",
        ink: "#20231f",
        olive: "#606b53",
      },
    },
  },
  plugins: [],
};
