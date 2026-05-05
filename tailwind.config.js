/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1b1826",
        primaryLight: "#32303d25",
      },
      fontFamily: {
        spaceMono: ["SpaceMono"],
        codyRegular: ["CodystarRegular"],
        codyLight: ["CodystarLight"],
        copse: ["Copse"],
        hiMelodyRegular: ["HiMelodyRegular"],
        oreganoItalic: ["OreganoItalic"],
        oreganoRegular: ["OreganoRegular"],
      },
    },
  },
  plugins: [],
};
