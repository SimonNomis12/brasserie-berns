/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'aprila': ['Playfair Display', 'serif'], // Elegant serif font for headings
        'breul': ['Inter', 'sans-serif'], // Using Inter as fallback for Breul Grotesk
      },
    },
  },
  plugins: [],
};
