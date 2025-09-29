/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "2rem", 
        sm: "2rem",
        md: "2rem",
        lg: "2rem",
        xl: "2rem",
        "2xl": "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        brand: {
          light: "#A7F3D0",
          DEFAULT: "#10B981",
          dark: "#047857",
        },
      },
     fontFamily: {
        primary: ["var(--font-jakarta)"], // Plus Jakarta Sans → for headings
        secondary: ["var(--font-inter)"], // Inter → for body text
      },
    },
  },
  plugins: [],
};
