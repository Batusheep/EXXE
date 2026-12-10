/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#272422', pearl: '#efedeb', stone: '#c9c2bc' },
      fontFamily: { sans: ['Manrope', 'sans-serif'] },
    },
  },
  plugins: [],
}
