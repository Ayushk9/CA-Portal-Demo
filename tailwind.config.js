/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B3A5C',
        accent: '#C8960C',
        surface: '#F5F7FA',
        card: '#FFFFFF',
        success: '#1E8449',
        warning: '#D35400',
        danger: '#A93226',
        'text-main': '#1C2833',
        'text-muted': '#5D6D7E',
        border: '#E0E6ED',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
