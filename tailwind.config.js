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
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          accent: '#38bdf8',
          navy: '#0F172A',
        },
        surface: {
          light: '#FFFFFF',
          muted: '#F6F9FC',
          border: '#E2E8F0',
          dark: '#070f20',
          'dark-card': '#101e35',
          'dark-border': '#263b58',
        }
      },
    },
  },
  plugins: [],
}
