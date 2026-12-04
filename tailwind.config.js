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
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#047857',
          700: '#065f46',
          800: '#064e3b',
          900: '#022c22',
          accent: '#14b8a6',
          navy: '#0F172A',
        },
        surface: {
          light: '#FFFFFF',
          muted: '#F6F9FC',
          border: '#E2E8F0',
          dark: '#081b17',
          'dark-card': '#102a23',
          'dark-border': '#25463b',
        }
      },
    },
  },
  plugins: [],
}
