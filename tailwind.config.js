/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,css}",
  ],
  theme: {
    extend: {
      colors: {
        'druman-primary': '#FF3300',
        'druman-dark-grey': '#7D7E7A',
        'druman-black': '#000000',
        'druman-light-bg': '#F9FAFB',
      },
    },
  },
  plugins: [],
}