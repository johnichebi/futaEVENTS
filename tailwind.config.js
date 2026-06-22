/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4caf50',
        'dark-bg': '#121212',
        'dark-surface': '#1e1e1e',
      },
    },
  },
  plugins: [],
}
