/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#faf6f0',
        beige: '#eee4d6',
        sand: '#e3d3ba',
        ink: '#1c1712',
        burgundy: '#5c1a2b',
        gold: '#b98d4f',
        goldLight: '#d8b988',
      },
      maxWidth: {
        '8xl': '1440px',
      },
    },
  },
  plugins: [],
}
