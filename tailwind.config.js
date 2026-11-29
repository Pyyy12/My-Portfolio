/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        surface: {
          900: '#0c0e12',
          800: '#14181f',
          700: '#1e242e',
          600: '#2a3340',
        },
        accent: '#22c55e',
      }
    },
  },
  plugins: [],
}