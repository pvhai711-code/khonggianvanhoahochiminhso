/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hcm: {
          red: '#C8102E',
          darkred: '#900C1F',
          gold: '#FFD700',
          darkgold: '#D4AF37',
          lotus: '#FFF0F5',
          cream: '#FFFDD0'
        }
      },
      fontFamily: {
        serif: ['Merriweather', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
