/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0A0A0A',
        'bg-surface': '#141414',
        'gold': '#D4AF37',
        'gold-light': '#F59E0B',
        'text-primary': '#F5F5F5',
        'text-secondary': '#A3A3A3',
        'border-subtle': '#292524',
        'whatsapp': '#25D366',
      },
      fontFamily: {
        'heading': ['Montserrat', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}