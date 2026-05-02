/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'smu-blue': '#0033A0',
        'smu-red': '#CC0035',
        'smu-gold': '#B89650',
        'ath-dark': '#0A0A12',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
