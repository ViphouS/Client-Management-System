/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#037EF3",
        secondary: "#0CB9C1",
        accent: "#7552CC",
        success: "#00c16e",
        warning: "#ffc845",
        error: "#F85A40",
        orange: "#F48924",
        neutral: "#52565E",
        "base-100": "#ffffff",
        "base-200": "#f5f5f5",
        "base-300": "#e5e5e5",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          primary: "#037EF3",
          secondary: "#0CB9C1",
          accent: "#7552CC",
          neutral: "#52565E",
          "base-100": "#ffffff",
          "base-200": "#f5f5f5",
          "base-300": "#e5e5e5",
          info: "#0CB9C1",
          success: "#00c16e",
          warning: "#ffc845",
          error: "#F85A40",
        },
      },
    ],
  },
};
