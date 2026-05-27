/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: {
    relative: true,
    files: ["./index.html", "./src/**/*.{js,jsx}"],
  },
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#ff7a1a",
          blue: "#246bfe",
          ink: "#101828",
        },
      },
      boxShadow: {
        widget: "0 24px 70px rgba(16, 24, 40, 0.18)",
        lift: "0 12px 30px rgba(36, 107, 254, 0.16)",
      },
    },
  },
  plugins: [],
};
