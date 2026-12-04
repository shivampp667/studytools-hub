/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff4ec',
          100: '#ffe6d6',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#ff9a7a',
          500: '#ff6b4a',
          600: '#d9381e',
          700: '#b92c14',
          800: '#1E40AF',
          900: '#1E3A8A',
          accent: '#ffc857',
          navy: '#2a1020',
        },
        surface: {
          light: '#FFFFFF',
          muted: '#fff4ec',
          border: '#efc9b3',
          dark: '#150a1f',
          'dark-card': '#20102f',
          'dark-border': '#43275c',
        }
      },
    },
  },
  plugins: [],
}
