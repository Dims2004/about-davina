import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Space Mono"', '"DM Mono"', "monospace"],
        script: ['"Alex Brush"', "cursive"],
        hand: ['"Caveat"', "cursive"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        manila: {
          50: "#FAF6EE",
          100: "#F5EEDC",
          200: "#EBDCB9",
          300: "#DFC896",
          400: "#CEAE6C",
        },
        parchment: "#FBF9F4",
        journal: "#FCFAF5",
        ink: "#141413",
        folderYellow: "#F6CF46",
        ecru: "#EFECE6",
      },
      boxShadow: {
        paper: "0 15px 35px -5px rgba(0,0,0,0.18), 0 5px 15px rgba(0,0,0,0.08)",
        clothespin: "0 20px 30px -10px rgba(45,30,10,0.35)",
        polaroid:
          "0 18px 28px -7px rgba(18,18,18,0.25), 0 2px 6px rgba(0,0,0,0.06)",
        binder:
          "0 25px 50px -12px rgba(28,25,23,0.35), inset 0 0 40px rgba(0,0,0,0.03)",
        sticker: "0 4px 10px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [forms, containerQueries],
};
