/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "playfair": ["'Playfair Display'", "Georgia", "serif"],
        "dm-sans":  ["'DM Sans'", "sans-serif"],
      },
      colors: {
        swim: {
          blue:   "#1A9BD7",
          navy:   "#0F1B2D",
          amber:  "#F5A623",
          light:  "#E8F6FD",
        },
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        swim: "0 8px 40px rgba(26,155,215,0.18)",
      },
    },
  },
  plugins: [],
};
