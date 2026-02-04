/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'easy': '#00b8a3',
        'medium': '#ffc01e',
        'hard': '#ff375f'
      }
    },
  },
  plugins: [],
}
